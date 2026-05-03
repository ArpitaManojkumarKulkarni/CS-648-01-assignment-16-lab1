import EmployeeFilter from './EmployeeFilter.jsx';
import EmployeeAdd from './EmployeeAdd.jsx';

function EmployeeRow(props) {
  const emp = props.employee;

  return (
    <tr>
      <td>{emp.id}</td>
      <td>{emp.firstName}</td>
      <td>{emp.lastName}</td>
      <td>{emp.age}</td>
      <td>{emp.dateOfJoining}</td>
      <td>{emp.title}</td>
      <td>{emp.department}</td>
      <td>{emp.employeeType}</td>
      <td>{emp.currentStatus}</td>
    </tr>
  );
}

function EmployeeTable(props) {
  const rows = props.employees.map(e => (
    <EmployeeRow key={e.id} employee={e} />
  ));

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Age</th>
          <th>Date of Joining</th>
          <th>Title</th>
          <th>Department</th>
          <th>Employee Type</th>
          <th>Current Status</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

export default class EmployeeList extends React.Component {
  constructor() {
    super();

    this.state = {
      employees: [
        {
          id: 1,
          firstName: 'Arpita',
          lastName: 'Kulkarni',
          age: 25,
          dateOfJoining: '2024-01-15',
          title: 'Employee',
          department: 'IT',
          employeeType: 'FullTime',
          currentStatus: 1,
        },
      ],
    };

    this.createEmployee = this.createEmployee.bind(this);
  }

  createEmployee(emp) {
    emp.id = this.state.employees.length + 1;
    emp.currentStatus = 1;

    this.setState({
      employees: [...this.state.employees, emp],
    });
  }

  render() {
    return (
      <React.Fragment>
        <h1>Employee Management System</h1>

        <EmployeeFilter />

        <hr />

        <EmployeeTable employees={this.state.employees} />

        <hr />

        <EmployeeAdd createEmployee={this.createEmployee} />
      </React.Fragment>
    );
  }
}