import Dexie,{type Table} from 'dexie';import type {Project} from './model';
export type Preferences={id:string;active:string;format:'jpeg'|'png';quality:number;directory?:FileSystemDirectoryHandle};
class Store extends Dexie{projects!:Table<Project,string>;settings!:Table<Preferences,string>;constructor(){super('design-constructor');this.version(1).stores({projects:'id',settings:'id'});}}
export const db=new Store();