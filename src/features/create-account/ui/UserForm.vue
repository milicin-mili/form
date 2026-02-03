<template>
  <div
    class="grid grid-cols-1 md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-4 items-center"
  >
    <BaseInput
      v-model="label"
      v-bind="labelAttrs"
      label="Метка"
      :error="errors.label"
      @blur="handleValidate"
    />
    <BaseSelect
      v-model="type"
      v-bind="typeAttrs"
      :error="errors.type"
      :options="Object.values(UserType)"
      label="Тип"
      @change="handleValidate"
      @blur="handleValidate"
    />
    <BaseInput
      v-model="login"
      v-bind="loginAttrs"
      label="Логин"
      :error="errors.login"
      @blur="handleValidate"
      :class="type === UserType.LOCAL ? '' : 'lg:col-span-2'"
    />
    <BaseInput
      v-if="type === UserType.LOCAL"
      v-model="password"
      v-bind="passwordAttrs"
      label="Пароль"
      type="password"
      :error="errors.password"
      @blur="handleValidate"
    />
    <BaseButton
      severity="danger"
      class="md:mt-8 w-full lg:w-[42px] h-[42px] justify-self-end"
      @click="handleRemove"
    >
      <i class="pi pi-trash" />
      <span class="lg:hidden">Удалить</span>
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { BaseButton, BaseInput, BaseSelect } from '@/shared/ui'
import { UserType, type User, type LabelItem } from '@/features/create-account/model/types'
import { useForm } from 'vee-validate'
import * as yup from 'yup'

interface Props {
  user: User
}

interface UserFormData {
  label: string
  type: UserType
  login: string
  password?: string | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  update: [user: User]
  remove: [user: User]
}>()

const schema = yup.object({
  label: yup.string().optional().max(50, 'Максимум 50 символов'),
  type: yup.string<UserType>().required('Обязательно для заполнения'),
  login: yup.string().required('Обязательно для заполнения').max(100, 'Максимум 100 символов'),
  password: yup
    .string()
    .nullable()
    .test('password-required', 'Обязательно для заполнения', function (value) {
      if (this.parent.type === UserType.LOCAL) {
        return !!value
      }
      return true
    })
    .max(100, 'Максимум 100 символов'),
})

const { meta, values, defineField, errors } = useForm<UserFormData>({
  validationSchema: schema,
  initialValues: {
    ...props.user,
    label: props.user.label.map((item) => item.text).join('; '),
    password: props.user.type === UserType.LOCAL ? props.user.password : null,
  },
})

const [label, labelAttrs] = defineField('label')
const [type, typeAttrs] = defineField('type')
const [login, loginAttrs] = defineField('login')
const [password, passwordAttrs] = defineField('password')

const parseLabel = (labelValue: string): LabelItem[] => {
  if (!labelValue) return []
  return labelValue
    .split(';')
    .map((item) => ({ text: item.trim() }))
    .filter((item) => item.text)
}

const handleValidate = async () => {
  console.log(meta.value, values, errors.value)
  if (meta.value.valid) {
    const updatedUser: User = {
      ...props.user,
      ...values,
      password: values.type === UserType.LOCAL ? values.password || null : null,
      label: parseLabel(values.label || ''),
    }
    emit('update', updatedUser)
  }
}

watch(type, () => {
  handleValidate()
})

const handleRemove = () => {
  emit('remove', props.user)
}
</script>
