# Memory Management and Garbage Collection Interview Questions

## Table of Contents

- [Garbage Collection and Object Lifetime](#garbage-collection-and-object-lifetime)
- [Generations](#generations)
- [Finalization](#finalization)
- [Destruction Versus Collection](#destruction-versus-collection)
- [Weak References](#weak-references)
- [The Using Statement and `IDisposable`](#the-using-statement-and-idisposable)
- [Dispose Pattern](#dispose-pattern)
- [Finalize Versus Dispose](#finalize-versus-dispose)
- [Destructor, Dispose, and Finalize](#destructor-dispose-and-finalize)
- [Additional References](#additional-references)

## Garbage Collection and Object Lifetime

The CLR's garbage collector reclaims memory for objects that are no longer reachable by the application. Reference-type variables, including variables on the stack, static variables, and references stored in live objects, can be roots that keep an object alive.

The following is a simplified view of the process:

1. The garbage collector assumes that objects are unreachable.
2. It traverses the application's roots and marks reachable objects.
3. It reclaims memory used by objects that were not marked reachable.
4. It may compact the managed heap and make the reclaimed memory available for new allocations.

The garbage collector is triggered by factors such as memory pressure and heap allocation. It is not possible to predict exactly when collection will occur. It is generally performed when the runtime needs memory or when the application domain or process is shutting down.

The garbage collector releases memory for managed objects, but it does not automatically release every external resource, such as file handles or database connections. Classes that own unmanaged or expensive resources should implement deterministic cleanup when appropriate.

[↑ Back to Top](#table-of-contents)

## Generations

Reference-type objects in an application have different lifetimes. Some remain alive for the life of the application, while others are used only by a single method.

The garbage collector examines only a subset of the managed heap during each collection by grouping objects into generations:

1. **Generation 0** contains recently allocated objects.
2. **Generation 1** contains objects that survived a generation 0 collection.
3. **Generation 2** contains objects that survived older collections.

The garbage collector usually starts with generation 0. If it does not reclaim enough memory, it can collect generation 1 and then generation 2.

This scheme improves performance because short-lived objects are likely to be unreachable and can be collected frequently, while older objects are not examined as often. An object promoted to a higher generation has survived collection and is treated as a potentially longer-lived object.

Checking every object during every collection would spend significant time reexamining objects that are likely to survive.

### When Generations Are Collected

- Generation 0 collections are frequent and relatively inexpensive.
- Generation 1 collections occur less frequently.
- Generation 2 collections are the least frequent and usually the most expensive.

An object can survive collection and be promoted to the next generation. The runtime decides when a collection occurs and which generations it includes.

[↑ Back to Top](#table-of-contents)

## Finalization

Finalization is a mechanism for releasing unmanaged resources held by a managed object. In C#, a finalizer is declared with destructor syntax:

```csharp
public class Dog
{
    ~Dog()
    {
        // Release unmanaged resources.
    }
}
```

A C# destructor is compiled into an override of the base finalization method. The exact time at which the garbage collector calls a finalizer is undefined.

### Garbage Collection of Objects with Finalizers

When the garbage collector finds an unreachable object with a finalizer:

1. The object is placed on the finalization queue.
2. The object is retained until its finalizer has run.
3. The finalizer runs on a dedicated finalization thread.
4. The object becomes eligible for collection during a later collection pass.

As a result, reclaiming memory for an object with a finalizer may require at least two collection passes.

### Finalization Limitations

- The finalizer execution time is not deterministic.
- Finalizers are not guaranteed to run if the process terminates abruptly.
- Finalizers for different objects are not guaranteed to run in a particular order.
- The finalizer thread is unspecified.
- If object `A` refers to object `B` and both have finalizers, `B` might be finalized before `A`.
- Finalizers require reference types. Value types do not have the finalization behavior of reference types.
- Finalization can keep objects and the objects they reference alive longer than expected.

### When to Implement a Finalizer

In general, finalizers are rarely needed. Implement a finalizer only when an object owns unmanaged resources that must be released.

Do not implement a finalizer:

- If the object does not own unmanaged resources.
- When a managed resource, such as a `Stream`, can be disposed by implementing `IDisposable`.
- To perform general managed-object cleanup.

A finalizer should:

- Release only unmanaged resources owned by the class.
- Keep its cleanup logic short and avoid side effects.
- Avoid adding references to managed objects.
- Avoid calling methods on other managed objects.
- Be implemented as part of the dispose pattern where deterministic cleanup is required.

Prefer `SafeHandle` or another runtime-provided resource wrapper instead of writing a custom finalizer when one is available.

### The SafeHandle Alternative

`System.Runtime.InteropServices.SafeHandle` provides a safer way to wrap unmanaged resources. It manages release behavior without the complexity of a custom finalizer.

Common derived types include:

- `Microsoft.Win32.SafeHandles.SafeFileHandle`
- `Microsoft.Win32.SafeHandles.SafeMemoryMappedFileHandle`
- `Microsoft.Win32.SafeHandles.SafeMemoryMappedViewHandle`

[↑ Back to Top](#table-of-contents)

## Destruction Versus Collection

Automatic memory management separates resource cleanup from memory reclamation.

1. An object becomes eligible for **destruction** when no user code except finalizer code references it.
2. A finalizer may run before the object is destroyed.
3. After finalization, the object becomes eligible for collection.
4. The garbage collector later reclaims the object's managed memory.

Finalization and collection are not the same operation. Finalization can release unmanaged resources, while collection reclaims managed heap memory.

The CLR may never run a finalizer if the process terminates before the runtime has a chance to finalize the object.

[↑ Back to Top](#table-of-contents)

## Weak References

Normally, a strong reference keeps an object alive. Once only weak references remain, the garbage collector can reclaim the object.

Use `WeakReference` to inspect an object without keeping it alive:

```csharp
Dog dog = new Dog("Bowser");
WeakReference dogReference = new WeakReference(dog);

Console.WriteLine(dogReference.IsAlive);

dog = null;
GC.Collect();

Console.WriteLine(dogReference.IsAlive);
```

To access the target safely:

```csharp
Dog? dog = dogReference.Target as Dog;
if (dog is not null)
{
    // Use dog.
}
```

The target can become unreachable before or during use, so code that accesses `WeakReference.Target` must handle a `null` result.

[↑ Back to Top](#table-of-contents)

## The Using Statement and `IDisposable`

The `using` statement provides deterministic, exception-safe disposal for objects that implement `IDisposable`.

```csharp
using (StreamWriter writer = new StreamWriter(@"D:\Remember.txt"))
{
    writer.Write("RIP");
}
```

The compiler converts this pattern into `try/finally` code that calls `Dispose()` in the `finally` block. The C# version using a declaration is also supported:

```csharp
using StreamWriter writer = new StreamWriter(@"D:\Remember.txt");
writer.Write("RIP");
```

`IDisposable` defines the `Dispose` method:

```csharp
public interface IDisposable
{
    void Dispose();
}
```

The primary purpose of `Dispose` is to release unmanaged or expensive resources immediately. It can be called while other strong references to the object remain alive, so it can provide deterministic cleanup.

The garbage collector does not control when a normal `Dispose` call occurs. The caller or an owning scope must invoke it, and the `using` statement helps ensure that it is invoked.

[↑ Back to Top](#table-of-contents)

## Dispose Pattern

When a class owns unmanaged resources, implement `IDisposable` and optionally a finalizer. A client calls `Dispose` for deterministic cleanup. The finalizer acts as a safety net if the caller forgets to dispose the object.

Calling `Dispose` should:

1. Release managed and unmanaged resources as needed.
2. Prevent repeated cleanup.
3. Call `GC.SuppressFinalize(this)` if cleanup is complete.

The finalizer should call the protected disposal method with `disposing` set to `false`.

```csharp
public class Dog : IDisposable
{
    private bool disposed;

    public void Dispose()
    {
        Dispose(true);
        GC.SuppressFinalize(this);
    }

    protected virtual void Dispose(bool disposing)
    {
        if (disposed)
        {
            return;
        }

        if (disposing)
        {
            // Free managed resources here.
        }

        // Free unmanaged resources here.
        disposed = true;
    }

    ~Dog()
    {
        Dispose(false);
    }
}
```

In this pattern:

- `disposing == true` indicates cleanup initiated explicitly through `Dispose`.
- `disposing == false` indicates cleanup initiated by the finalizer.
- Managed resources should only be released for explicit disposal.
- Unmanaged resources should be released through both paths.

### Base and Derived Dispose Implementations

```csharp
public class BaseResource : IDisposable
{
    private bool disposed;

    public void Dispose()
    {
        Dispose(true);
        GC.SuppressFinalize(this);
    }

    protected virtual void Dispose(bool disposing)
    {
        if (disposed)
        {
            return;
        }

        if (disposing)
        {
            // Release managed resources.
        }

        // Release unmanaged resources.
        disposed = true;
    }

    ~BaseResource()
    {
        Dispose(false);
    }
}

public sealed class DerivedResource : BaseResource
{
    private bool disposed;

    protected override void Dispose(bool disposing)
    {
        if (disposed)
        {
            return;
        }

        if (disposing)
        {
            // Release derived managed resources.
        }

        // Release derived unmanaged resources.
        disposed = true;
        base.Dispose(disposing);
    }
}
```

Do not add another public parameterless `Dispose` method or a separate finalizer to a derived class. Derived cleanup should occur in the derived `Dispose(bool)` implementation.

[↑ Back to Top](#table-of-contents)

## Finalize Versus Dispose

### `Finalize`

- Called by the runtime during finalization.
- Used to clean up unmanaged resources if explicit disposal was skipped.
- Nondeterministic.
- Requires at least another collection pass before the object can be reclaimed.
- In C#, declared with destructor syntax rather than by overriding `Finalize` directly.

### `Dispose`

- Exposed through `IDisposable`.
- Called explicitly by application code or a `using` statement.
- Deterministic with respect to when the caller invokes it.
- Can release resources even while other references to the object remain alive.
- Faster and more predictable for resource cleanup than waiting for a finalizer.
- Calls `GC.SuppressFinalize(this)` when cleanup is complete to avoid an unnecessary finalizer pass.

Both methods should clean up resources owned by the object, but `Dispose` is the preferred explicit mechanism.

[↑ Back to Top](#table-of-contents)

## Destructor, Dispose, and Finalize

A C# destructor implicitly participates in finalization. The language does not allow application code to override `Finalize` directly.

```csharp
public class Car
{
    ~Car()
    {
        // Cleanup statements.
    }
}
```

Conceptually, C# translates a destructor into finalization code similar to:

```csharp
protected override void Finalize()
{
    try
    {
        // Cleanup statements.
    }
    finally
    {
        base.Finalize();
    }
}
```

Application code should not implement or call `Finalize` directly. A destructor runs when finalization is scheduled by the garbage collector, so the programmer cannot control exactly when it runs.

`Dispose` belongs to `IDisposable` and gives the caller control over cleanup. It can be called explicitly or automatically by a `using` statement.

[↑ Back to Top](#table-of-contents)

## Additional References

- [Dispose and Finalize Cleanup](https://learn.microsoft.com/dotnet/standard/garbage-collection/implementing-dispose)
- [Object.Finalize](https://learn.microsoft.com/dotnet/api/system.object.finalize)
- [SafeHandle](https://learn.microsoft.com/dotnet/api/system.runtime.interopservices.safehandle)
- [IDisposable](https://learn.microsoft.com/dotnet/api/system.idisposable)
- [Using Statement](https://learn.microsoft.com/dotnet/csharp/language-reference/statements/using)

[↑ Back to Top](#table-of-contents)
