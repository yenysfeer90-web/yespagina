import React from 'react';

interface ArtworkRendererProps {
  designId: string;
  isDarkShirt?: boolean;
  customImageUrl?: string | null;
  className?: string;
}

export const ArtworkRenderer: React.FC<ArtworkRendererProps> = ({
  designId,
  isDarkShirt = false,
  customImageUrl = null,
  className = 'w-full h-full'
}) => {
  if (designId === 'custom' && customImageUrl) {
    return <img src={customImageUrl} alt="Diseño original cargado" className={`${className} object-contain`} />;
  }

  const ink = isDarkShirt ? '#FAF8F5' : '#111111';

  switch (designId) {
    case 'cartagena-mask':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <g fill={ink} fontSize="24" fontWeight="900" fontFamily="'Oswald', sans-serif">
            <text x="58" y="168">CAR</text><text x="68" y="196">TA</text>
            <text x="230" y="168">GE</text><text x="230" y="196">NA</text>
          </g>
          <path d="M108 118C128 96 192 96 212 118L204 134C186 118 134 118 116 134Z" fill="#E89A1C"/>
          <path d="M114 108C136 86 184 86 206 108L200 120C180 104 140 104 120 120Z" fill="#1B7A8C"/>
          <path d="M122 98C142 78 178 78 198 98L192 108C174 94 146 94 128 108Z" fill="#C85A32"/>
          <g transform="translate(160, 102)">
            <circle cx="0" cy="-7" r="6" fill="#1B7A8C"/><circle cx="7" cy="0" r="6" fill="#1B7A8C"/>
            <circle cx="0" cy="7" r="6" fill="#1B7A8C"/><circle cx="-7" cy="0" r="6" fill="#1B7A8C"/>
            <circle cx="0" cy="0" r="3" fill="#FAF8F5"/>
          </g>
          <path d="M112 132H160V268L130 248L112 198V132Z" fill="#F2B705"/>
          <path d="M160 132H208V198L190 248L160 268V132Z" fill="#C85A32"/>
          <rect x="116" y="182" width="28" height="22" fill="#1B7A8C"/>
          <rect x="176" y="142" width="26" height="20" fill="#F2B705"/>
          <path d="M118 158Q136 142 154 158Q136 172 118 158Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5"/>
          <circle cx="136" cy="158" r="6.5" fill="#111111"/>
          <path d="M166 172Q184 158 202 172Q184 184 166 172Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5"/>
          <circle cx="184" cy="172" r="5" fill="#111111"/>
          <path d="M160 132V212H148L160 132Z" fill="#111111"/>
          <path d="M138 228Q160 216 182 228Q160 242 138 228Z" fill="#D95338" stroke="#111111" strokeWidth="2"/>
        </svg>
      );
    case 'nativa':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <text x="160" y="64" textAnchor="middle" fill={ink} fontSize="44" fontStyle="italic" fontWeight="700" fontFamily="'Cormorant Garamond', Georgia, serif">nativa</text>
          <path d="M114 134C114 114 132 102 154 102C176 102 192 116 192 138V184C192 208 174 224 152 224C130 224 114 208 114 184V134Z" fill="#C85A32"/>
          <path d="M112 114C132 98 174 98 194 114L188 124C166 112 140 112 118 124Z" fill="#F2B705"/>
          <path d="M126 94C144 82 168 82 184 94L176 104C160 96 146 96 132 104Z" fill="#1B7A8C"/>
          <circle cx="110" cy="186" r="11" stroke="#F2B705" strokeWidth="3.5"/>
          <circle cx="195" cy="186" r="11" stroke="#F2B705" strokeWidth="3.5"/>
          <path d="M116 254C132 238 184 238 206 254L216 286H104L116 254Z" fill="#1B7A8C"/>
        </svg>
      );
    case 'cartagena-skyline':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M188 46L192 64H184L188 46Z" fill={ink}/>
          <path d="M164 114C164 82 176 62 188 62C200 62 212 82 212 114H164Z" stroke={ink} strokeWidth="5"/>
          <rect x="162" y="122" width="52" height="58" stroke={ink} strokeWidth="4.5"/>
          <path d="M112 248C104 202 100 162 106 122" stroke={ink} strokeWidth="6.5" strokeLinecap="round"/>
          <path d="M106 122C80 108 58 114 44 132M106 122C128 106 148 106 162 118" stroke={ink} strokeWidth="4" strokeLinecap="round"/>
          <text x="188" y="232" textAnchor="middle" fill={ink} fontSize="42" fontStyle="italic" fontWeight="700" fontFamily="'Cormorant Garamond', Georgia, serif" transform="rotate(-9 188 232)">Cartagena</text>
        </svg>
      );
    case 'sol-mar-arena':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="174" cy="114" r="24" fill="#C85A32"/>
          <circle cx="192" cy="162" r="14" stroke="#F2B705" strokeWidth="4.5"/>
          <text x="160" y="218" textAnchor="middle" fill="#F2B705" fontSize="48" fontWeight="900" fontFamily="'Oswald', sans-serif" letterSpacing="4">S O L</text>
          <text x="160" y="256" textAnchor="middle" fill="#1B7A8C" fontSize="44" fontWeight="900" fontFamily="'Oswald', sans-serif" letterSpacing="3">MAR</text>
          <text x="160" y="294" textAnchor="middle" fill="#EDE6DC" fontSize="42" fontWeight="900" fontFamily="'Oswald', sans-serif" letterSpacing="2">ARENA</text>
        </svg>
      );
    case 'palenquera':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="182" cy="154" r="64" fill="#F2B705"/>
          <path d="M56 226Q108 202 160 226T264 226V254H56Z" fill="#1B7A8C"/>
          <ellipse cx="164" cy="116" rx="68" ry="16" fill="#C4B299"/>
          <path d="M118 178C118 142 156 128 192 144V262H118V178Z" fill="#C85A32"/>
          <circle cx="154" cy="204" r="13" stroke="#F2B705" strokeWidth="4"/>
        </svg>
      );
    case 'the-moon':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <text x="160" y="64" textAnchor="middle" fill={ink} fontSize="28" fontWeight="900" fontFamily="'Oswald', sans-serif" letterSpacing="4">THE MOON</text>
          <circle cx="160" cy="175" r="76" fill="#141416"/>
          <circle cx="204" cy="166" r="22" fill="#C85A32"/>
          <text x="160" y="292" textAnchor="middle" fill={ink} fontSize="24" fontStyle="italic" fontWeight="600" fontFamily="'Cormorant Garamond', Georgia, serif">is magic here</text>
        </svg>
      );
    case 'winged-heart':
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M160 264L74 176C48 146 56 98 98 90C124 85 148 98 160 118C172 98 196 85 222 90C264 98 272 146 246 176L160 264Z" fill="#C85A32" stroke="#EDE6DC" strokeWidth="4" strokeDasharray="10 4"/>
          <text x="160" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="'Oswald', sans-serif">FLY</text>
          <text x="160" y="190" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="'Oswald', sans-serif">WHERE YOU</text>
          <text x="160" y="210" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="'Oswald', sans-serif">FEEL ALIVE</text>
        </svg>
      );
    case 'fearless':
    default:
      return (
        <svg viewBox="0 0 320 350" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="76" y="72" width="168" height="192" fill="#141416" rx="4"/>
          <path d="M84 88L160 80V254H84Z" fill="#E87A24"/>
          <path d="M160 80L236 88V254H160Z" fill="#1B7A8C"/>
          <polygon points="104,104 160,124 216,104 226,184 160,240 94,184" fill="#FAF8F5" stroke="#141416" strokeWidth="3"/>
          <ellipse cx="132" cy="158" rx="14" ry="8" fill="#141416"/><ellipse cx="188" cy="158" rx="14" ry="8" fill="#141416"/>
          <text x="160" y="294" textAnchor="middle" fill={ink} fontSize="24" fontWeight="900" letterSpacing="8" fontFamily="'Oswald', sans-serif">FEARLESS</text>
        </svg>
      );
  }
};
