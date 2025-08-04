const express = require('express');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// In-memory employee list
let employees = [
    { id: 1, name: "Arun", designation: 'Software Engineer', location: 'Thiruvananthapuram', salary: 95000  },
    { id: 2, name: "Albin", designation: 'Product Manager', location: 'Kollam', salary: 120000  },
    { id: 3, name: "Akshaya",designation: 'UX Designer', location: 'Kottayam', salary: 85000 },
    { id: 4, name: "Ananthu", designation: 'HR Specialist', location: 'Alapuzha', salary: 70000  }
];

function emproutes(nav) {
    // Homepage - Show all employees
    router.get('/index', (req, res) => {
        res.render('index', {
            title: "HR Doc",
            nav,
            employees
        });
    });

    // Registration page - blank form for new employee
    router.get('/registration', (req, res) => {
        res.render('registration', {
            title: "Employee Registration",
            nav,
            employee: null // for handling edit vs add
        });
    });

    // Handle add employee
    router.post('/add', (req, res) => {
        const { name, designation, location, salary } = req.body;

        if (!name || !designation || !location || !salary) {
            return res.status(400).send("All fields are required.");
        }

        const newEmployee = {
            id: employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1,
            name,
            designation,
            location,
            salary: parseFloat(salary)
        };

        employees.push(newEmployee);
        res.redirect('/index');
    });

    // Remove employee
    router.post('/remove/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const index = employees.findIndex(emp => emp.id === id);

        if (index !== -1) {
            employees.splice(index, 1);
            res.redirect('/index');
        } else {
            res.status(404).send({ error: 'Employee not found' });
        }
    });

    // Load edit form
    router.get('/edit/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const employee = employees.find(emp => emp.id === id);

        if (employee) {
            res.render('registration', {
                title: 'Edit Employee',
                nav,
                employee
            });
        } else {
            res.status(404).send({ error: 'Employee not found' });
        }
    });

    // Handle update of employee details
    router.post('/edit/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const { name, designation, location, salary } = req.body;
        const employee = employees.find(emp => emp.id === id);

        if (employee) {
            employee.name = name;
            employee.designation = designation;
            employee.location = location;
            employee.salary = parseFloat(salary);
            res.redirect('/index');
        } else {
            res.status(404).send({ error: 'Employee not found' });
        }
    });

    return router;
}

module.exports = emproutes;
