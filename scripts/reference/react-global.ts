import * as React from 'react'

// tsx compiles JSX with the classic runtime, which reads a global React.
Object.assign(globalThis, { React })
