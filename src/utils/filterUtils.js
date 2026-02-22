export const filterData = (data, searchTerm, department) => {
  return data.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`;

    const matchesSearch =
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      user.company.department === department;

    return matchesSearch && matchesDepartment;
  });
};