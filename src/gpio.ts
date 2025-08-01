export enum GpioMode {
  Disable = 0,
  Input = 1,
  Output = 2,
  OutputOd = 3,
  InputOutputOd = 4,
  InputOutput = 5
}

export enum GpioError {
  Ok = 0,
  InvalidArg = 1,
  Fail = 2,
  NotSupported = 3,
  Timeout = 4,
  InvalidState = 5
}

export enum GpioPull {
  PullupDisable = 0,
  PullupEnable = 1,
  PulldownDisable = 2,
  PulldownEnable = 3
}

export enum GpioIntType {
  IntrDisable = 0,
  IntrPosedge = 1,
  IntrNegedge = 2,
  IntrAnyedge = 3,
  IntrLowLevel = 4,
  IntrHighLevel = 5
}

export enum Adc1Channel {
  Channel0 = 0,
  Channel1 = 1,
  Channel2 = 2,
  Channel3 = 3,
  Channel4 = 4,
  Channel5 = 5,
  Channel6 = 6,
  Channel7 = 7
}

export enum AdcWidth {
  Width9Bit = 0,
  Width10Bit = 1,
  Width11Bit = 2,
  Width12Bit = 3
}

export enum AdcAtten {
  Atten0db = 0,
  Atten25db = 1,
  Atten6db = 2,
  Atten11db = 3
}


// @ts-ignore
@external("gpio", "gpio_set_level")
export declare function gpioSetLevel(gpioNum: u32, level: u32): GpioError;


// @ts-ignore
@external("gpio", "gpio_reset_pin")
export declare function gpioResetPin(gpioNum: u32): GpioError;


// @ts-ignore
@external("gpio", "gpio_set_direction")
export declare function gpioSetDirection(gpioNum: u32, mode: GpioMode): GpioError;


// @ts-ignore
@external("gpio", "gpio_config")
export declare function gpioConfig(pinBitMask: u64, mode: GpioMode, pullUpEn: GpioPull, pullDownEn: GpioPull, intrType: GpioIntType): GpioError;


// @ts-ignore
@external("gpio", "gpio_get_level")
export declare function gpioGetLevel(gpioNum: u32): u32;


// @ts-ignore
@external("gpio", "adc1_config_width")
export declare function adc1ConfigWidth(width: AdcWidth): GpioError;


// @ts-ignore
@external("gpio", "adc1_config_channel_atten")
export declare function adc1ConfigChannelAtten(channel: Adc1Channel, atten: AdcAtten): GpioError;


// @ts-ignore
@external("gpio", "adc1_get_raw")
export declare function adc1GetRaw(channel: Adc1Channel): u32;