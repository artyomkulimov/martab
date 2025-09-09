import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import { I18nManager, Platform, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import en from "../../locales/en/common.json";
import ar from "../../locales/ar/common.json";
import hi from "../../locales/hi/common.json";
import ur from "../../locales/ur/common.json";

const supportedLanguages = ["en", "ar", "hi", "ur"] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];

const STORAGE_KEY = "app.language";

function detectDeviceLanguage(): SupportedLanguage {
	try {
		const locales = (Localization as any).getLocales ? (Localization as any).getLocales() : [];
		const primary = Array.isArray(locales) && locales.length > 0 ? locales[0] : undefined;
		const code = primary?.languageCode ? String(primary.languageCode).toLowerCase() : undefined;
		if (code && (supportedLanguages as readonly string[]).includes(code)) {
			return code as SupportedLanguage;
		}
	} catch {}
	return "en";
}

let initialLanguage = detectDeviceLanguage();

const resources = {
	en: { common: en },
	ar: { common: ar },
	hi: { common: hi },
	ur: { common: ur },
};

i18n.use(initReactI18next).init({
	compatibilityJSON: "v4",
	resources,
	lng: initialLanguage,
	fallbackLng: "en",
	ns: ["common"],
	defaultNS: "common",
	interpolation: { escapeValue: false },
	react: { useSuspense: false },
});

function isLanguageRTL(lang: SupportedLanguage): boolean {
	return lang === "ar" || lang === "ur";
}

function applyRTLIfNeeded(lang: SupportedLanguage) {
	const shouldRTL = isLanguageRTL(lang);
	if (I18nManager.isRTL !== shouldRTL) {
		if (Platform.OS !== "web") {
			I18nManager.allowRTL(shouldRTL);
			I18nManager.forceRTL(shouldRTL);
		}
	}
}

applyRTLIfNeeded(initialLanguage);

export async function getStoredLanguage(): Promise<SupportedLanguage | null> {
	try {
		const value = await AsyncStorage.getItem(STORAGE_KEY);
		if (value && (supportedLanguages as readonly string[]).includes(value)) {
			return value as SupportedLanguage;
		}
		return null;
	} catch {
		return null;
	}
}

export async function initLanguage(): Promise<void> {
	const stored = await getStoredLanguage();
	if (stored && stored !== i18n.language) {
		initialLanguage = stored;
		applyRTLIfNeeded(stored);
		i18n.changeLanguage(stored);
	}
}

export async function setAppLanguage(lang: SupportedLanguage): Promise<void> {
	const prevLang = i18n.language as SupportedLanguage;
	const prevRTL = isLanguageRTL(prevLang);
	const nextRTL = isLanguageRTL(lang);
	await AsyncStorage.setItem(STORAGE_KEY, lang);
	if (prevRTL !== nextRTL) {
		applyRTLIfNeeded(lang);
		await i18n.changeLanguage(lang);
		Alert.alert(i18n.t("common.appName"), i18n.t("components.loading.processing"));
	} else {
		await i18n.changeLanguage(lang);
	}
}

export function getNextLanguage(current: SupportedLanguage): SupportedLanguage {
	const idx = supportedLanguages.indexOf(current);
	const next = (idx + 1) % supportedLanguages.length;
	return supportedLanguages[next];
}

export default i18n;
