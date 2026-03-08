
export  interface AlertProps {
    type?:'success' | 'info' | 'warning' | 'danger' | 'primary',
    effect?:'dark' | 'light',
    closable?:boolean,
    icon?:string
}