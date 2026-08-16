/*
We are creating a nested structure using core React Library, which seems something like this:-

<div id="parent">
    <div id="child-1">
        <h1 id="child-11">This is the first h1 heading of the page</h1>
        <h2 id=="child-12">This is the first h2 heading of the page </h2>
    </div>
    <div id="child-2">
        <h1 id="child-21">This is the second h1 heading of the page</h1>
        <h2 id=="child-22">This is the second h2 heading of the page </h2>
    </div>
</div>

Learning- By just creating this basic structure we can able to understand the importance of using bundler and all other prerequistic for sthe development using react library.
*/

const parent = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement("div", { id: "child-1" }, [
      React.createElement(
        "h1",
        { id: "child-11" },
        "This is the first h1 heading tag of the page",
      ),
      React.createElement(
        "h2",
        { id: "child-12" },
        "This is the first h2 heading tag of the page",
      ),
    ]),
  ],
  React.createElement("div", { id: "child-2" }, [
    React.createElement(
      "h1",
      { id: "child-21" },
      "This is the second h1 heading tag of the page.",
    ),
    React.createElement(
      "h2",
      { id: "child-22" },
      "This is the second h2 heading tag of the page.",
    ),
  ]),
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
