# epley

[Epley Formula][1] for one-repetition maximum.

## Example

```javascript
import { epley } from 'epley';

epley(100, 6);
// => 120
```

## Installation

```bash
$ npm install epley
```

## API

```javascript
import { epley } from 'epley';
```

### `epley(weight: number, reps: number)`

Given _Number_ `weight` and _Number_ `reps`, returns Epley's one-repetition
maximum as a _Number_.

   [1]: https://en.wikipedia.org/wiki/One-repetition_maximum#Epley_Formula
