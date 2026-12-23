<script setup lang="ts">
import { nextTick, reactive, ref, useId } from 'vue'
import { today, validate, type Field } from './form'
import { t, type Text } from './i18n'

const props = defineProps<{ fields: Field[]; submit: Text }>()

const id = useId()
const values = reactive<Record<string, string>>({})
const errors = reactive<Record<string, Text | null>>({})
const done = ref(false)
const form = ref<HTMLFormElement>()
const result = ref<HTMLElement>()

function clearValues() {
  for (const field of props.fields) {
    values[field.name] = ''
    errors[field.name] = null
  }
}
clearValues()

const fieldId = (field: Field) => `${id}-${field.name}`

function describedBy(field: Field) {
  const ids = []
  if (field.hint) ids.push(`${fieldId(field)}-hint`)
  if (errors[field.name]) ids.push(`${fieldId(field)}-error`)
  return ids.join(' ') || undefined
}

function check(field: Field) {
  errors[field.name] = validate(field, values)
}

/** Recheck fields that show an error. Fixing one field can fix another, like date and time. */
function onInput() {
  props.fields.filter((field) => errors[field.name]).forEach(check)
}

function inputType(field: Field) {
  return field.type === 'zip' || field.type === 'number' ? 'text' : field.type
}

async function onSubmit() {
  props.fields.forEach(check)
  await nextTick()
  const firstBad = props.fields.find((field) => errors[field.name])
  if (firstBad) {
    form.value?.querySelector<HTMLElement>(`[name="${firstBad.name}"]`)?.focus()
    return
  }
  done.value = true
  await nextTick()
  result.value?.focus()
}

async function startOver() {
  clearValues()
  done.value = false
  await nextTick()
  form.value?.querySelector<HTMLElement>('input, select, textarea')?.focus()
}
</script>

<template>
  <div class="demo-form">
    <div v-if="done" ref="result" class="df-result" role="status" tabindex="-1">
      <p class="df-result-title">
        {{ t({ en: 'This is a demo. Nothing was sent.', es: 'Esto es una demostración. No se envió nada.' }) }}
      </p>
      <p>
        {{
          t({
            en: 'Your answers passed every check. On a real site, they would go to the business now.',
            es: 'Tus datos están completos. En un sitio real, le llegarían al negocio en este momento.',
          })
        }}
      </p>
      <button type="button" class="df-button" @click="startOver">
        {{ t({ en: 'Start over', es: 'Empezar de nuevo' }) }}
      </button>
    </div>

    <form v-else ref="form" class="df-form" novalidate @submit.prevent="onSubmit">
      <p class="df-note">
        {{
          t({
            en: 'Demo form: nothing you type is sent or saved.',
            es: 'Formulario de demostración: nada de lo que escribas se envía ni se guarda.',
          })
        }}
      </p>
      <div
        v-for="field in fields"
        :key="field.name"
        class="df-field"
        :class="{ 'df-half': field.half, 'df-invalid': errors[field.name] }"
      >
        <label :for="fieldId(field)">
          {{ t(field.label) }}
          <span v-if="!field.required" class="df-optional">{{ t({ en: '(optional)', es: '(opcional)' }) }}</span>
        </label>
        <p v-if="field.hint" :id="`${fieldId(field)}-hint`" class="df-hint">{{ t(field.hint) }}</p>

        <select
          v-if="field.type === 'select'"
          :id="fieldId(field)"
          v-model="values[field.name]"
          :name="field.name"
          :required="field.required"
          :aria-invalid="!!errors[field.name]"
          :aria-describedby="describedBy(field)"
          @change="onInput"
        >
          <option value="">{{ t({ en: 'Choose one', es: 'Elige una opción' }) }}</option>
          <option v-for="option in field.options" :key="option.value" :value="option.value">
            {{ t(option.label) }}
          </option>
        </select>
        <textarea
          v-else-if="field.type === 'textarea'"
          :id="fieldId(field)"
          v-model="values[field.name]"
          :name="field.name"
          :required="field.required"
          rows="4"
          :aria-invalid="!!errors[field.name]"
          :aria-describedby="describedBy(field)"
          @input="onInput"
        ></textarea>
        <input
          v-else
          :id="fieldId(field)"
          v-model="values[field.name]"
          :name="field.name"
          :type="inputType(field)"
          :inputmode="field.type === 'zip' || field.type === 'number' ? 'numeric' : undefined"
          :min="field.type === 'date' ? today() : undefined"
          :autocomplete="field.autocomplete"
          :required="field.required"
          :aria-invalid="!!errors[field.name]"
          :aria-describedby="describedBy(field)"
          @input="onInput"
        />
        <p v-if="errors[field.name]" :id="`${fieldId(field)}-error`" class="df-error">
          {{ t(errors[field.name]!) }}
        </p>
      </div>
      <button type="submit" class="df-button">{{ t(submit) }}</button>
    </form>
  </div>
</template>

<!-- Layout only. Each site sets the look through these variables and classes. -->
<style>
.df-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem 1rem;
}
.df-form > * {
  grid-column: 1 / -1;
}
.df-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
@media (min-width: 560px) {
  .df-field.df-half {
    grid-column: span 1;
  }
}
.df-field label {
  font-weight: 600;
}
.df-optional {
  font-weight: 400;
}
.df-hint,
.df-note,
.df-error {
  font-size: 0.9375rem;
}
.df-field :is(input, select, textarea) {
  width: 100%;
  min-height: 3rem;
  padding: 0.65rem 0.75rem;
  border: var(--df-border, 1px solid #6b6b6b);
  border-radius: var(--df-radius, 0);
  background: var(--df-bg, #fff);
  color: var(--df-fg, #111);
  font: inherit;
}
.df-field :is(input, select) {
  height: 3rem;
}
.df-field textarea {
  resize: vertical;
}
.df-invalid :is(input, select, textarea) {
  border-color: var(--df-error, #b3261e);
  box-shadow: inset 0 0 0 1px var(--df-error, #b3261e);
}
.df-error {
  color: var(--df-error, #b3261e);
  font-weight: 600;
}
.df-button {
  justify-self: start;
  min-height: 3rem;
  padding: 0.75rem 1.5rem;
  border: 0;
  border-radius: var(--df-radius, 0);
  background: var(--df-button-bg, #111);
  color: var(--df-button-fg, #fff);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.df-result {
  display: grid;
  gap: 1rem;
}
.df-result-title {
  font-size: 1.375rem;
  font-weight: 700;
}
</style>
