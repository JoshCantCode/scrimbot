export interface CMUser {
  id: string // also sub
  urn: string
  username: string
  biography: string
  connectedAccounts: []
  overviewUrl: string
  dateCreated: Date
  picture: string
}
