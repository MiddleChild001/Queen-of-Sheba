import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'

function FacebookIcon({ className }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M13.5 21v-8h2.75l.41-3.12H13.5V7.89c0-.9.25-1.52 1.55-1.52h1.66V3.58c-.29-.04-1.27-.12-2.42-.12-2.4 0-4.04 1.47-4.04 4.17v2.25H7.54V13h2.71v8h3.25Z" /></svg>
}

function InstagramIcon({ className }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
}

export default function Footer(){
  return (
    <footer className="bg-card mt-12 py-8">
      <div className="container mx-auto flex flex-col gap-6 px-6 text-sm text-gray-400 md:flex-row md:items-end md:justify-between">
        <div>
          <strong>QUEEN OF SHEBA</strong>
          <div className="mt-2">2308 N MacArthur Blvd, Oklahoma City, OK 73127</div>
          <div className="mt-1">(405) 606-8616</div>
          <div className="mt-4 flex items-center gap-4">
            <a href="mailto:queenofshebaokc@gmail.com" className="text-primary transition hover:text-white" aria-label="Email Queen of Sheba"><FontAwesomeIcon icon={faEnvelope} className="h-5 w-5" /></a>
            <a href="https://web.facebook.com/profile.php?id=100063625239759" target="_blank" rel="noreferrer" className="text-primary transition hover:text-white" aria-label="Queen of Sheba on Facebook"><FacebookIcon className="h-6 w-6" /></a>
            <a href="https://www.instagram.com/queenofshebaokc/" target="_blank" rel="noreferrer" className="text-primary transition hover:text-white" aria-label="Queen of Sheba on Instagram"><InstagramIcon className="h-5 w-5" /></a>
          </div>
        </div>
        <div>© Queen of Sheba — All rights reserved</div>
      </div>
    </footer>
  )
}
