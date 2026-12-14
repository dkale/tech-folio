# My Questions for Conducting an Interview

<a id="table-of-contents"></a>
## Table of Contents

- [General, Leadership & Interview Approach](#general-leadership-interview-approach)
- [Object-Oriented Programming, C# & .NET](#object-oriented-programming-c-net)
    - [What is the “Direct Connection” and “Indirect Connection” with respect to Entity Framework? (Diaspark Interview)](#oop-direct-connection-indirect-connection)
    - [What are eager loading and lazy loading in Entity Framework?](#oop-eager-lazy-loading)
    - [What is the difference between static and singleton?](#oop-static-singleton)
    - [What are SOLID principles?](#oop-solid-principles)
    - [What is dependency injection?](#oop-dependency-injection)
    - [What is a module? How do you implement lazy loading?](#oop-module-lazy-loading)
    - [How can an existing ASP.NET application support an Angular application?](#oop-extend-existing-aspnet-angular)
- [Concurrency, Asynchronous & Reactive Programming](#concurrency-asynchronous-reactive-programming)
    - [What is reactive programming? What is responsive programming?](#concurrency-reactive-responsive-programming)
    - [What is multithreading?](#concurrency-multithreading)
    - [What is asynchronous programming?](#concurrency-asynchronous-programming)
    - [How would you implement a timeout for an asynchronous operation?](#concurrency-async-operation-timeout)
    - [What is the difference between concurrency and parallelism?](#concurrency-vs-parallelism)
    - [Is JavaScript multithreaded?](#javascript-multithread)
    - [How can multithreading be achieved in JavaScript?](#javascript-achieve-multithreading)
    - [What is required for a language to be multithreaded?](#javascript-multithread-requirements)
    - [What are Web Workers?](#javascript-web-workers)
    - [What are the event queue and event loop?](#javascript-event-queue-event-loop)
- [JavaScript](#javascript)
    - [What is the difference between `==` and `===` in JavaScript?](#javascript-equality)
    - [What are JavaScript closures? When would you use them?](#javascript-closures)
    - [What are promises?](#javascript-promises)
    - [What is `async` and `await` in JavaScript?](#javascript-async-await)
    - [How does `this` work in JavaScript?](#javascript-this-context)
    - [What is hoisting?](#javascript-hoisting)
    - [What does the `getSecretIdentity` example output, and why?](#javascript-getsecretidentity)
    - [In what order are the numbers 1–4 logged, and why?](#javascript-event-loop-order)
- [Angular & RxJS](#angular-rxjs)
    - [What are Observables, hot and cold Observables, BehaviorSubject, ReplaySubject, and EventEmitter?](#angular-observables)
    - [What is the difference between `ngOnInit()` and a constructor? Where should each be used?](#angular-ngoninit-constructor)
    - [What are Angular lifecycle hooks, and why are they used?](#angular-lifecycle-hooks)
    - [How does Angular change detection work? What is `ChangeDetectionStrategy`?](#angular-change-detection)
    - [What are decorators?](#angular-decorators)
    - [What is content projection?](#angular-content-projection)
    - [What is tree shaking in Angular?](#angular-tree-shaking)
- [Vue.js](#vuejs)
    - [Explain the `<slot>` element in Vue.js.](#vue-slot)
    - [What is a scoped slot in Vue.js?](#vue-scoped-slot)
    - [What is a single-file component?](#vue-single-file-component)
- [Web Components, DOM & UI Concepts](#web-components-dom-ui-concepts)
    - [What are Web Components?](#web-components)
    - [What is Shadow DOM? What is Virtual DOM? What is the difference?](#web-shadow-virtual-dom)
    - [What is `ViewEncapsulation`?](#web-view-encapsulation)
- [Globalization & Localization](#globalization-localization)
    - [What is globalization and localization?](#globalization-localization-concepts)
    - [How could you add a method to a `Date` instance that returns the next day?](#globalization-next-day-date-method)

---

<a id="general-leadership-interview-approach"></a>
## General, Leadership & Interview Approach

- Have you worked closely with the basics of the technology, or only with the business implementation?
- Will you be able to work independently, drive yourself, or lead a team? Do you have experience leading a team?
- Rate yourself in OOP, JavaScript, Angular, and Vue.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="object-oriented-programming-c-net"></a>
## Object-Oriented Programming, C# & .NET

<a id="oop-direct-connection-indirect-connection"></a>
### What is the “Direct Connection” and “Indirect Connection” with respect to Entity Framework? (Diaspark Interview)

<a id="oop-eager-lazy-loading"></a>
### What are eager loading and lazy loading in Entity Framework?

<a id="oop-static-singleton"></a>
### What is the difference between static and singleton?

**OOP**

<a id="oop-solid-principles"></a>
### What are SOLID principles?

<a id="oop-dependency-injection"></a>
### What is dependency injection?

<a id="oop-module-lazy-loading"></a>
### What is a module? How do you implement lazy loading?

<a id="oop-extend-existing-aspnet-angular"></a>
### How can an existing ASP.NET application support an Angular application?

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="concurrency-asynchronous-reactive-programming"></a>
## Concurrency, Asynchronous & Reactive Programming

<a id="concurrency-reactive-responsive-programming"></a>
### What is reactive programming? What is responsive programming?

<a id="concurrency-multithreading"></a>
### What is multithreading?

<a id="concurrency-asynchronous-programming"></a>
### What is asynchronous programming?

<a id="concurrency-async-operation-timeout"></a>
### How would you implement a timeout for an asynchronous operation?

```csharp
// Approach 1: CancellationTokenSource with timeout
using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));
await SomeOperationAsync(cts.Token); // throws OperationCanceledException on timeout

// Approach 2: Task.WhenAny race
var operationTask = SomeOperationAsync();
var completed = await Task.WhenAny(operationTask, Task.Delay(TimeSpan.FromSeconds(5)));
if (completed != operationTask)
    throw new TimeoutException();
return await operationTask;
```

<a id="concurrency-vs-parallelism"></a>
### What is the difference between concurrency and parallelism?

Concurrency means executing multiple tasks at the same time but not necessarily simultaneously. When more than one task must be performed with a single resource, concurrency is used. In a single-core environment, concurrency is achieved through context switching.

Parallelism means performing more than one task simultaneously, such as singing and bathing at the same time.

The term asynchronous is related to thread execution. In an asynchronous model, when one task executes, the system can switch to another task without waiting for the previous task to complete.

Asynchronous programming helps achieve concurrency. In a multithreaded environment, asynchronous programming is one way to achieve parallelism.

<a id="javascript-multithread"></a>
### Is JavaScript multithreaded?

<a id="javascript-achieve-multithreading"></a>
### How can multithreading be achieved in JavaScript?

JavaScript is not multithreaded because the browser's JavaScript interpreter is single-threaded. `setTimeout()` can provide scheduling and "fake" concurrency.

<a id="javascript-multithread-requirements"></a>
### What is required for a language to be multithreaded?

Shared memory, locks, semaphores, and other concurrent programming tools.

<a id="javascript-web-workers"></a>
### What are Web Workers?

A Web Worker is a JavaScript script that runs in the background independently of other scripts without affecting page performance. The user can continue interacting with the page while the worker runs.

<a id="javascript-event-queue-event-loop"></a>
### What are the event queue and event loop?

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="javascript"></a>
## JavaScript

<a id="javascript-equality"></a>
### What is the difference between `==` and `===` in JavaScript?

<a id="javascript-closures"></a>
### What are JavaScript closures? When would you use them?

**Two one-sentence summaries**

- A closure is the local variables for a function kept alive after the function has returned.
- A closure is a stack frame that is not deallocated when the function returns.

A closure occurs when a function creates an environment that binds local variables to it so those variables remain alive after the function returns. A closure combines a function with any variables that were in scope when the closure was created.

The following code returns a reference to a function:

```javascript
function sayHello2(name) {
    var text = 'Hello ' + name; // local variable
    var sayAlert = function() {
        alert(text);
    };
    return sayAlert;
}

var test = sayHello2(' World'); // matches the function name above
test();
```

Closures reduce the need to pass state around the application. The inner function has access to the variables in the outer function, so the information does not need to be stored elsewhere.

This is important when the inner function is called after the outer function has exited. The most common example is an event handler. In that case, the caller does not control the arguments passed to the function, so a closure is useful for retaining state.

<a id="javascript-promises"></a>
### What are promises?

<a id="javascript-async-await"></a>
### What is `async` and `await` in JavaScript?

<a id="javascript-this-context"></a>
### How does `this` work in JavaScript?

```javascript
var fullname = 'John Doe';
var obj = {
    fullname: 'Colin Ihrig',
    prop: {
        fullname: 'Aurelio De Rosa',
        getFullname: function() {
            return this.fullname;
        }
    }
};

console.log(obj.prop.getFullname());
var test = obj.prop.getFullname;
console.log(test());
```

**Answer**

The code prints `Aurelio De Rosa` and `John Doe`. The reason is that the context of a function, represented by the `this` keyword, depends on how the function is invoked rather than how it is defined.

In the first `console.log()` call, `getFullname()` is invoked as a method of `obj.prop`, so its context is that object and it returns `Aurelio De Rosa`. When `getFullname` is assigned to `test`, it is invoked as a global function, so `this` refers to the global object. The global object has a `fullname` property set to `John Doe`.

<a id="javascript-hoisting"></a>
### What is hoisting?

```javascript
function test() {
    console.log(a);
    console.log(foo());
    var a = 1;

    function foo() {
        return 2;
    }
}

test();
```

**Answer**

The code outputs `undefined` and `2`.

Variables and function declarations are hoisted, but variables do not retain assigned values during hoisting. At the time `a` is printed, it exists in the function but is still `undefined`. The code is equivalent to:

```javascript
function test() {
    var a;

    function foo() {
        return 2;
    }

    console.log(a);
    console.log(foo());
    a = 1;
}

test();
```

<a id="javascript-getsecretidentity"></a>
### What does the `getSecretIdentity` example output, and why?

```javascript
var hero = {
    _name: 'John Doe',
    getSecretIdentity: function() {
        return this._name;
    }
};

var stoleSecretIdentity = hero.getSecretIdentity;
console.log(stoleSecretIdentity());
console.log(hero.getSecretIdentity());
```

**What is the issue, and how can it be fixed?**

The code outputs:

```text
undefined
John Doe
```

The first `console.log()` prints `undefined` because `stoleSecretIdentity` is extracted from `hero` and invoked in the global context, where `_name` does not exist.

One way to fix the function is to bind it to `hero`:

```javascript
var stoleSecretIdentity = hero.getSecretIdentity.bind(hero);
```

<a id="javascript-event-loop-order"></a>
### In what order are the numbers 1–4 logged, and why?

```javascript
(function() {
    console.log(1);
    setTimeout(function() {
        console.log(2);
    }, 1000);
    setTimeout(function() {
        console.log(3);
    }, 0);
    console.log(4);
})();
```

**Answer**

The values are logged in this order:

```text
1
4
3
2
```

The calls to `console.log(1)` and `console.log(4)` execute immediately. The call to `console.log(2)` is delayed by 1000 milliseconds, while the call to `console.log(3)` is delayed by zero milliseconds.

Although `setTimeout()` with a zero delay attempts to execute the function as soon as possible, it does not execute immediately. It places the function on the event queue for the next timer tick. Therefore, `console.log(4)` executes before `console.log(3)`.

The browser event loop checks the event queue and processes pending events. If an event occurs while the browser is busy, it is appended to the queue. When the current task completes, the event loop processes the queued event.

`setTimeout()` also places the referenced function in the event queue when the browser is busy.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="angular-rxjs"></a>
## Angular & RxJS

<a id="angular-observables"></a>
### What are Observables, hot and cold Observables, BehaviorSubject, ReplaySubject, and EventEmitter?

<a id="angular-ngoninit-constructor"></a>
### What is the difference between `ngOnInit()` and a constructor? Where should each be used?

<a id="angular-lifecycle-hooks"></a>
### What are Angular lifecycle hooks, and why are they used?

<a id="angular-change-detection"></a>
### How does Angular change detection work? What is `ChangeDetectionStrategy`?

<a id="angular-decorators"></a>
### What are decorators?

<a id="angular-content-projection"></a>
### What is content projection?

<a id="angular-tree-shaking"></a>
### What is tree shaking in Angular?

Tree shaking is a build step that removes unused code so the application becomes smaller. It can be visualized as shaking a physical tree so dead branches and leaves fall off.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="vuejs"></a>
## Vue.js

<a id="vue-slot"></a>
### Explain the `<slot>` element in Vue.js.

With Vue slots, you can structure an HTML interface, similar to TypeScript, and use it as a guide to build components through template injection. This is a scalable and efficient way to pass template code from one component to another.

<a id="vue-scoped-slot"></a>
### What is a scoped slot in Vue.js?

A scoped slot lets a parent component pass data to a child component so the child can render content based on that data. The slot provides a template that the parent fills with data, and the child uses that data to render content in a specific way. The data's scope is limited to the child component.

<a id="vue-single-file-component"></a>
### What is a single-file component?

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="web-components-dom-ui-concepts"></a>
## Web Components, DOM & UI Concepts

<a id="web-components"></a>
### What are Web Components?

<a id="web-shadow-virtual-dom"></a>
### What is Shadow DOM? What is Virtual DOM? What is the difference?

<a id="web-view-encapsulation"></a>
### What is `ViewEncapsulation`?

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="globalization-localization"></a>
## Globalization & Localization

<a id="globalization-localization-concepts"></a>
### What is globalization and localization?

Globalization makes software adaptable to different languages and regions so it can be used around the world.

Localization adapts software for a particular region or language. It includes not only language but also cultural elements such as date and time formats, currency and number formats, and units of measurement.

<a id="globalization-next-day-date-method"></a>
### How could you add a method to a `Date` instance that returns the next day?

Declare a method on the `Date` object's prototype. Use `this` to access the current value of the `Date` instance.

```javascript
Date.prototype.nextDay = function() {
    var currentDate = this.getDate();
    return new Date(this.setDate(currentDate + 1));
};

var date = new Date();
console.log(date); // Fri May 16 2014 20:47:14 GMT-0500
console.log(date.nextDay()); // Sat May 17 2014 20:47:14 GMT-0500
```

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
