// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces

import type { SvelteComponent } from "svelte";

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	interface ResponseObject {
        success: string;
        error: string;
        status: number | null;
    };

	interface Quilt {
		id: number;
		quilter: string;
		name: string;
		slug: string;
		size: string | null;
		date_start: string | null;
		date_finished: string | null;
		year: number | null;
		techniques: string[] | never[] | null;
		blocks: string | null;
		orphan_blocks: string | null;
		patterns: string[] | never[] | null;
		details: string | null;
		collection: string | null;
		images: string[];
	};

	interface Pattern {
		label: string;
        value: boolean;
	};

	interface Technique {
		label: string;
		value: boolean;
	};

	interface RadioOptions {
		label: string;
		value: string;
	};

	interface ItemWithID {
		label: string;
		value: boolean;
		id: number;
	};

	interface SearchTerms {
		name: string;
		patterns: string[] | never[];
		techniques: string[] | never[];
	};

	interface SearchTermsObj {
		name: string;
		patterns: never[] | ItemWithID[];
		techniques: never[] | ItemWithID[];
	};

	interface SearchQuilt {
		id: number;
		quilter: string;
		name: string;
		slug: string;
		size: string | null;
		date_start: string | null;
		date_finished: string | null;
		year: number | null;
		techniques: string[] | never[] | null;
		blocks: string | null;
		orphan_blocks: string | null;
		patterns: string[] | never[] | null;
		details: string | null;
		collection: string | null;
		images: string[];
		searchTerms: SearchTerms;
	};

	interface QuiltTab {
		data: SearchQuilt[];
		id: string;
		index: number;
		label: string;
		panel: Component;
	};

	interface InspirationCardType {
		id: number;
		name: string;
		image: string;
		alt: string;
		path: string | null;
	};


	interface post {
		visible: boolean;
		title: string;
		slug: string;
		updatedAt: string;
	};
}

export {};
