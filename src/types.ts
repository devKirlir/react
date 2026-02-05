export interface Contact {
	name: string
	phone: string
	contactPerson?: string
}

export interface ContactGroup {
	customers: Contact[]
	executors: Contact[]
}

export interface GlossaryItem {
	term: string
	definition: string
}

export interface PageData {
	[key: string]: {
		contacts: ContactGroup
		glossaryItems: GlossaryItem[]
		chart?: any
		table?: any
		cards?: any
	}
}
export interface LegendItem {
	color: string;
	label: string; 
	type: string; // Более общий тип
 }