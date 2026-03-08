export type SwitchModel = boolean | string | number;
export interface SwitchProps {
    modelValue?:SwitchModel;
    disabled?:boolean;
    activeText?:string;
    inactiveText?:string;
    activeValue?:SwitchModel;
    inactiveValue?:SwitchModel;
    name?:string;
    id?:string;
    size?:'large' | 'small';
    activeIcon?:string;
    inactiveIcon?:string;
}
export interface SwitchEmits {
    (e:'update:modelValue',value:SwitchModel):void;//自定义事件
    (e :'change',value:SwitchModel):void;
}