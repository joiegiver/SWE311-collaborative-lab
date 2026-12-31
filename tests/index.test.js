const greet = require("../index");

test("should greet Amanda", () => {
  expect(greet("Amanda")).toBe("Hello, Amanda!");
});