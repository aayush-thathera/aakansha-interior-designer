import { ContactSection } from '../components/contact/ContactSection'
import { usePageTitle } from '../hooks'
export default function Contact() {
  usePageTitle('Contact', 'Start a project with AAKANKSHA. Tell us about your home, villa, apartment or commercial space.')
  return <ContactSection page />
}
