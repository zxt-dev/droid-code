//go:build js && wasm

package main

import (
	"bytes"
	"fmt"
	"strings"
	"syscall/js"

	"github.com/traefik/yaegi/v2/interp"
	"github.com/traefik/yaegi/v2/stdlib"
)

func run(code string) (o, e string) {
	var out bytes.Buffer
	defer func() {
		if r := recover(); r != nil {
			o = out.String()
			e = fmt.Sprint("panic: ", r)
		}
	}()
	i := interp.New(interp.Options{Stdout: &out, Stderr: &out})
	if err := i.Use(stdlib.Symbols); err != nil {
		return out.String(), err.Error()
	}
	if _, err := i.Eval(code); err != nil {
		return out.String(), err.Error()
	}
	if out.Len() == 0 && strings.Contains(code, "func main(") {
		if _, err := i.Eval("main.main()"); err != nil {
			return out.String(), err.Error()
		}
	}
	return out.String(), ""
}

func main() {
	js.Global().Set("goRun", js.FuncOf(func(this js.Value, args []js.Value) any {
		o, e := run(args[0].String())
		return map[string]any{"out": o, "err": e}
	}))
	select {}
}
