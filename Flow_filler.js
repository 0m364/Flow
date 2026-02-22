const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const variableTypes = [];
const variableValues = [];

function getVariableTypes() {
  rl.question('Enter the variable type (int, float, str, bool): ', (variableType) => {
    if (['int', 'float', 'str', 'bool'].includes(variableType)) {
      variableTypes.push(variableType);
    } else {
      console.log('Invalid variable type.');
      getVariableTypes();
      return;
    }

    rl.question('Do you want to add another variable type? (y/n): ', (answer) => {
      if (answer === 'n') {
        getVariableValues(0);
      } else {
        getVariableTypes();
      }
    });
  });
}

function getVariableValues(index) {
  if (index < variableTypes.length) {
    const variableType = variableTypes[index];
    rl.question(`Enter the value for the ${variableType} variable: `, (value) => {
      variableValues.push(value);
      getVariableValues(index + 1);
    });
  } else {
    populateFlowchart();
  }
}

function populateFlowchart() {
  const flowchart = [];
  for (let i = 0; i < variableTypes.length; i++) {
    flowchart.push(`${variableTypes[i]}: ${variableValues[i]}`);
  }
  console.log(flowchart);
  rl.close();
}

getVariableTypes();
