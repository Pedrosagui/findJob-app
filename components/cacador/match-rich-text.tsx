import React from 'react';
import { Text } from 'react-native';

type Props = {
  text: string;
  baseColor: string;
  highlightColor: string;
  fontSize?: number;
  lineHeight?: number;
};

/** Interpreta trechos entre ** como destaque (cor mint) */
export function MatchRichText({ text, baseColor, highlightColor, fontSize = 15, lineHeight = 22 }: Props) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <Text style={{ fontSize, lineHeight, color: baseColor }}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={{ color: highlightColor, fontWeight: '700' }}>
            {part}
          </Text>
        ) : (
          part
        )
      )}
    </Text>
  );
}
