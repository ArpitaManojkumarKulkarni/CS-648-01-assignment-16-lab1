export default class EmployeeAdd extends React.Component {
  constructor() {
    super();
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();

    const form = document.forms.employeeAdd;

    const emp = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      age: parseInt(form.age.value),
      dateOfJoining: form.dateOfJoining.value,
      title: form.title.value,
      department: form.department.value,
      employeeType: form.employeeType.value,
    };

    this.props.createEmployee(emp);

    form.firstName.value = '';
    form.lastName.value = '';
    form.age.value = '';
    form.dateOfJoining.value = '';
    form.title.value = '';
    form.department.value = '';
    form.employeeType.value = '';
  }

  render() {
    return (
      <form name="employeeAdd" onSubmit={this.handleSubmit}>
        <input name="firstName" placeholder="First Name" />
        <input name="lastName" placeholder="Last Name" />
        <input name="age" placeholder="Age" />
        <input name="dateOfJoining" placeholder="YYYY-MM-DD" />
        <input name="title" placeholder="Title" />
        <input name="department" placeholder="Department" />
        <input name="employeeType" placeholder="Employee Type" />

        <button>Add</button>
      </form>
    );
  }
}