<script setup lang="ts">
import { computed } from 'vue'
import { t } from '../shared/i18n'
import { calendarHead as copy, months, services } from './content'

const month = defineModel<number>({ required: true })

const best = computed(() => services.filter((service) => service.months[month.value] === 2))
const possible = computed(() => services.filter((service) => service.months[month.value] === 1))
const levels = [copy.no, copy.possible, copy.best]
</script>

<template>
  <div class="calendar">
    <div class="month-side">
      <div class="month-picker" role="group" :aria-label="t(copy.pick)">
        <button v-for="(m, i) in months" :key="i" type="button" :aria-pressed="month === i" @click="month = i">
          <span aria-hidden="true">{{ t(m.short) }}</span>
          <span class="visually-hidden">{{ t(m.name) }}</span>
        </button>
      </div>
      <div class="month-note" aria-live="polite">
        <h3>{{ t(months[month]!.name) }}</h3>
        <dl>
          <dt>{{ t(copy.yours) }}</dt>
          <dd>{{ t(months[month]!.tip) }}</dd>
          <template v-if="best.length">
            <dt>{{ t(copy.ours) }}</dt>
            <dd>
              <ul>
                <li v-for="service in best" :key="service.id">
                  <a :href="`#${service.id}`">{{ t(service.name) }}</a>
                </li>
              </ul>
            </dd>
          </template>
          <template v-if="possible.length">
            <dt>{{ t(copy.alsoOurs) }}</dt>
            <dd>
              <ul>
                <li v-for="service in possible" :key="service.id">
                  <a :href="`#${service.id}`">{{ t(service.name) }}</a>
                </li>
              </ul>
            </dd>
          </template>
        </dl>
      </div>
    </div>

    <div class="year">
      <table role="table" :aria-label="t(copy.tableLabel)">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              <span class="visually-hidden">{{ t(copy.job) }}</span>
            </th>
            <th v-for="(m, i) in months" :key="i" role="columnheader" scope="col" :class="{ on: month === i }">
              <span aria-hidden="true">{{ t(m.short) }}</span>
              <span class="visually-hidden">{{ t(m.name) }}</span>
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          <tr v-for="service in services" :key="service.id" role="row">
            <th role="rowheader" scope="row">{{ t(service.short) }}</th>
            <td
              v-for="(level, i) in service.months"
              :key="i"
              role="cell"
              :class="[`level-${level}`, { on: month === i, first: service.months[i - 1] !== level, last: service.months[i + 1] !== level }]"
            >
              <span class="visually-hidden">{{ t(levels[level]!) }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <ul class="key" aria-hidden="true">
        <li><i class="level-2"></i>{{ t(copy.best) }}</li>
        <li><i class="level-1"></i>{{ t(copy.possible) }}</li>
      </ul>
    </div>
  </div>
</template>
