import type {
    ArrayParseOptions,
    BoolArrayParseOptions,
    NumberArrayParseOptions,
    NumberParseOptions,
} from './utils/types';

/**
 * An environment variable key, or a list of keys in order of precedence.
 * With a list, the first key that is set wins.
 */
export type EnvixKey = string | string[];

/**
 * The environment source an Envix instance reads from and writes to.
 */
export type EnvixOptions = {
    /**
     * Return the value of a key, or undefined when it is not set.
     */
    read: (key: string) => string | undefined,
    /**
     * Set a key, or remove it when the value is undefined.
     * Without it, write() throws an UnsupportedOperationError.
     */
    write?: (key: string, value: string | undefined) => void,
    /**
     * List all set keys.
     * Without it, read() without a key throws an UnsupportedOperationError.
     */
    keys?: () => string[],
};

/**
 * default and required are mutually exclusive.
 */
export type ReadOptions<D = unknown> = {
    /**
     * Returned when no key is set or the value does not parse.
     */
    default?: D,
    required?: false,
} | {
    default?: undefined,
    /**
     * Throw a NotSetError or InvalidValueError instead of returning undefined.
     */
    required?: boolean,
};

export type OptionalReadOptions<O extends object = object> = O & {
    default?: undefined,
    required?: false,
};

export type DefaultReadOptions<D, O extends object = object> = O & {
    default: D,
    required?: false,
};

export type RequiredReadOptions<O extends object = object> = O & {
    default?: undefined,
    required: true,
};

/**
 * The public contract of an Envix instance.
 */
export interface IEnvix {
    read() : Record<string, string | undefined>;
    read(key: EnvixKey, options?: OptionalReadOptions) : string | undefined;
    read<D>(key: EnvixKey, options: DefaultReadOptions<D>) : string | D;
    read(key: EnvixKey, options: RequiredReadOptions) : string;
    read<D>(key: EnvixKey, options?: ReadOptions<D>) : string | D | undefined;

    readArray<T = string>(key: EnvixKey, options?: OptionalReadOptions<ArrayParseOptions<T>>) : T[] | undefined;
    readArray<D, T = string>(key: EnvixKey, options: DefaultReadOptions<D, ArrayParseOptions<T>>) : T[] | D;
    readArray<T = string>(key: EnvixKey, options: RequiredReadOptions<ArrayParseOptions<T>>) : T[];
    readArray<D, T = string>(key: EnvixKey, options?: ReadOptions<D> & ArrayParseOptions<T>) : T[] | D | undefined;

    readBool(key: EnvixKey, options?: OptionalReadOptions) : boolean | undefined;
    readBool<D>(key: EnvixKey, options: DefaultReadOptions<D>) : boolean | D;
    readBool(key: EnvixKey, options: RequiredReadOptions) : boolean;
    readBool<D>(key: EnvixKey, options?: ReadOptions<D>) : boolean | D | undefined;

    readBoolArray(key: EnvixKey, options?: OptionalReadOptions<BoolArrayParseOptions>) : boolean[] | undefined;
    readBoolArray<D>(key: EnvixKey, options: DefaultReadOptions<D, BoolArrayParseOptions>) : boolean[] | D;
    readBoolArray(key: EnvixKey, options: RequiredReadOptions<BoolArrayParseOptions>) : boolean[];
    readBoolArray<D>(key: EnvixKey, options?: ReadOptions<D> & BoolArrayParseOptions) : boolean[] | D | undefined;

    readFloat(key: EnvixKey, options?: OptionalReadOptions<NumberParseOptions>) : number | undefined;
    readFloat<D>(key: EnvixKey, options: DefaultReadOptions<D, NumberParseOptions>) : number | D;
    readFloat(key: EnvixKey, options: RequiredReadOptions<NumberParseOptions>) : number;
    readFloat<D>(key: EnvixKey, options?: ReadOptions<D> & NumberParseOptions) : number | D | undefined;

    readInt(key: EnvixKey, options?: OptionalReadOptions<NumberParseOptions>) : number | undefined;
    readInt<D>(key: EnvixKey, options: DefaultReadOptions<D, NumberParseOptions>) : number | D;
    readInt(key: EnvixKey, options: RequiredReadOptions<NumberParseOptions>) : number;
    readInt<D>(key: EnvixKey, options?: ReadOptions<D> & NumberParseOptions) : number | D | undefined;

    readNumber(key: EnvixKey, options?: OptionalReadOptions<NumberParseOptions>) : number | undefined;
    readNumber<D>(key: EnvixKey, options: DefaultReadOptions<D, NumberParseOptions>) : number | D;
    readNumber(key: EnvixKey, options: RequiredReadOptions<NumberParseOptions>) : number;
    readNumber<D>(key: EnvixKey, options?: ReadOptions<D> & NumberParseOptions) : number | D | undefined;

    readNumberArray(key: EnvixKey, options?: OptionalReadOptions<NumberArrayParseOptions>) : number[] | undefined;
    readNumberArray<D>(key: EnvixKey, options: DefaultReadOptions<D, NumberArrayParseOptions>) : number[] | D;
    readNumberArray(key: EnvixKey, options: RequiredReadOptions<NumberArrayParseOptions>) : number[];
    readNumberArray<D>(key: EnvixKey, options?: ReadOptions<D> & NumberArrayParseOptions) : number[] | D | undefined;

    has(key: string) : boolean;

    write(key: string, value: string | undefined) : void;
}
