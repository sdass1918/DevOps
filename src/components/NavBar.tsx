const NavBar = () => {
  return (
    <div className="border-b flex justify-between">
      <h1 className="text-3xl font-bold underline ml-2">My App</h1>
      <nav>
        <ul className="flex gap-4 mr-2 mt-1">
          <li>
            <a href="https://google.com">Google</a>
          </li>
          <li>
            <a href="https://x.com">Twitter</a>
          </li>
          <li>
            <a href="https://instagram.com">Instagram</a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
