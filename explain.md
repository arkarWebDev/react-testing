# Why Mock a Module?

Purpose: Replace the real implementation with a fake one so your test doesn’t depend on real external resources or side effects.

Benefits:

- Avoid network calls → You don’t want tests failing because the API is down or slow.
- Control the output → You can make the function return predictable values to test specific scenarios.
- Speed up tests → No waiting for real services or heavy processes.
- Test error handling → Easily make the function throw an error to check your code’s response.

# Why Spy on a Function?

Purpose: Observe how many times a function is called, with what arguments, and in what order — without necessarily replacing its implementation (though you can).

Benefits:

- Verify interactions → Did the function get called? With correct parameters?
- Check call count → Was it called once, twice, or too many times?
- Partial mocking → Keep the real implementation but still watch calls.
- Debug logic flow → Ensure the right sequence of events happens in your component or logic.
