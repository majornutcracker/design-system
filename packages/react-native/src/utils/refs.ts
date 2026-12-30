import type {
  ComponentRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from "react";
import type { Pressable, TextInput } from "react-native";

/*
 * Written out instead of inferred: the inferred types point to internal files
 * of React Native, which would end up in the published declarations.
 */
export type PressableRef = ComponentRef<typeof Pressable>;
export type TextInputRef = ComponentRef<typeof TextInput>;

export type RefComponent<Props, Ref> = ForwardRefExoticComponent<
  Omit<Props, "ref"> & RefAttributes<Ref>
>;
