import { hasAuth } from '@/router/utils'
import { defineComponent, Fragment } from 'vue'

export default defineComponent({
  name: 'Auth',
  components: {},
  props: {
    value: {
      type: [String, Array],
      default: () => []
    }
  },
  setup(props, { slots }) {
    return () => {
      if (!slots) return null
      return hasAuth(props.value as string[]) ? <Fragment>{slots.default?.()}</Fragment> : null
    }
  }
})
