<script setup>
import { Primitive } from 'reka-ui'
import { cn } from '../../../lib/utils'
import { buttonVariants } from './variants'

const props = defineProps({
  as: { type: [String, Object], default: 'button' },
  asChild: Boolean,
  variant: String,
  size: String,
  class: [String, Array, Object]
})
</script>

<template>
  <Primitive
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <slot />
  </Primitive>
</template>
