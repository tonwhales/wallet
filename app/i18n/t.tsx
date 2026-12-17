import * as React from 'react';
import { LocalizedResources, LocalizedPluralsResources } from './schema';
import i18n from 'i18next';
import { Trans } from 'react-i18next';
import { Text } from 'react-native';

const strong = <Text style={{ fontWeight: '600' }} />;

export function t(source: LocalizedResources, options?: Record<string, unknown>): string {
    return i18n.t(source, options ?? {});
}

export function tStyled(source: LocalizedResources, options?: Record<string, unknown>): any {
    return (
        <Trans
            i18nKey={source as string}
            values={options}
            components={{ strong }}
        />
    )
}

export function p(source: LocalizedPluralsResources, count: number, options?: Record<string, unknown>): string {
    return i18n.t(source, { ...options, count });
}

export function pStyled(source: LocalizedPluralsResources, count: number, options?: Record<string, unknown>): any {
    return (
        <Trans
            i18nKey={source as string}
            values={{ ...options, count }}
            components={{ strong }}
        />
    )
}