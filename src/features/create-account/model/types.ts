export enum UserType {
  LOCAL = 'Локальная',
  LDAP = 'LDAP',
}

export type LabelItem = {
  text: string
}

export type User = {
  id: string
  label: LabelItem[]
  type: UserType
  login: string
  password?: string | null
}
