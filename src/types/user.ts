export interface CMUser {
  sub: string
  urn: string
  username: string
  biography: string
  connectedAccounts: []
  overviewUrl: string
  dateCreated: Date
  picture: string
}
