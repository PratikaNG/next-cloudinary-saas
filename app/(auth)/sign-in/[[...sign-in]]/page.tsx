// sign-in/[[...sign-in]]/page.tsx  -> catch all route in which all of the routes have been catched related to signup process.
import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return <SignIn />
}