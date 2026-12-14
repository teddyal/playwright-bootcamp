// Assignment: Create and Manage Test Cases
// You’ll need to:
// Create test cases with details like name, description, steps, and expected results.
// Group these test cases into a test run.
// Assign a status to the test run and keep track of the execution time.
// The structure of your solution will involve nested types to represent test cases and test runs

type TestCase = {
    id: number;
    name: string;
    description: string;
    steps: string[];
    expectedResult: string;
};

type RunStatus = "pending"|"in progress"|"completed"|"failed";

type TestRun = {
    testCases: TestCase[];
    status: RunStatus;
    executionTime: number;
};

const registerTest: TestCase = {
    id: 1,
    name:"Registration test",
    description:"descr",
    steps: ["Got to Registration Page", "Populate all the fields", "Press Register button"],
    expectedResult: "User is registered successfully",
};

const loginTest: TestCase = {
    id: 2,
    name: "Login test",
    description: "descr",
    steps: ["Got to Login Page", "Populate all the fields", "Press Login button"],
    expectedResult: "User is logged in successfully",
};

const myTestRun: TestRun = {
    testCases:[loginTest, registerTest],
    status:"in progress",
    executionTime: 30,
};

console.log(`Test Run Status: ${myTestRun.status}`)
console.log(`Test Run Status: ${myTestRun.executionTime}`)
