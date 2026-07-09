function Header({ countStudents }) {
  return (
    <header>
      <h1>Student Status Panel</h1>
      <p>Toplam Öğrenci: {countStudents}</p>
    </header>
  );
}

export default Header;
