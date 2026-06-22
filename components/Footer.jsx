export default function Footer() {
  return (
    <footer className="footer">
      <p>
        &copy; {new Date().getFullYear()} <span>Beauty Stylish</span>
        &nbsp;&middot;&nbsp;
        25 S Washington St Suite LL300, Naperville, IL
        &nbsp;&middot;&nbsp;
        (630) 359-1279
      </p>
      <p className="footer-sub">
        Natural Makeup Studio · Downtown Naperville ·{' '}
        <a
          href="https://www.instagram.com/naperville_beauty"
          target="_blank"
          rel="noopener noreferrer"
        >
          @naperville_beauty
        </a>
      </p>
    </footer>
  )
}
