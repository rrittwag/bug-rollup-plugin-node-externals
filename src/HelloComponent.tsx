import { FunctionComponent } from 'react'

export type HelloComponentProps = {
  receiver: string
}

export const HelloComponent: FunctionComponent<HelloComponentProps> = ({ receiver }) => (
  <h1>Hello {receiver}!</h1>
)
