// @ts-ignore
@external("env", "reboot")
export declare function reboot(): void;


// @ts-ignore
@external("env", "delay")
export declare function delay(milliseconds: u32): void;


// @ts-ignore
@external("env", "println")
export declare function println(message: u32): void;


// @ts-ignore
@external("env", "abort")
export declare function abort(a: i32, b: i32, c: i32, d: i32): void;