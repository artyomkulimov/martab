/// <reference types="nativewind/types" />

declare namespace NodeJS {
	interface ProcessEnv {
		EXPO_PUBLIC_RUNPOD_API_KEY?: string;
		EXPO_PUBLIC_RUNPOD_ENDPOINT?: string;
	}
}
