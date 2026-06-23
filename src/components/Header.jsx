export default function Header() {
  return (
    <>
      <header
        className="py-56 px-164

      "
      >
        <img src="./images/arch.svg" alt="Logo" />
        <nav>
          <ul>
            <li>
              <Link to={"/"}>About Us</Link>
            </li>

            <li>
              <Link to={"/about"}>About Us</Link>
            </li>
            <li>
              <Link to={"/contact"}>Contact</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
