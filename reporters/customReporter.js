class CustomReporter {

    onBegin(config, suite) {

        console.log(`Total tests started: ${suite.allTests().length}`);
    }

    onTestEnd(test, result) {

        console.log(`Test completed: ${test.title}`);
        console.log(`Status: ${result.status}`);
    }

    onEnd(result) {

        console.log(`Final test run status: ${result.status}`);
    }
}

module.exports = CustomReporter;