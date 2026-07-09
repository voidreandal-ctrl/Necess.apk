import React, { useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

// ─── Types ────────────────────────────────────────────────────────────────────
type ProductStatus = 'to_buy' | 'bought';
type Category = 'Tous' | 'Parfums' | 'Douche' | 'Soin corps' | 'Déodorants' | 'Autres';

interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<Category, 'Tous'>;
  price?: number;
  status: ProductStatus;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const CATEGORIES: Category[] = ['Tous', 'Parfums', 'Douche', 'Soin corps', 'Déodorants', 'Autres'];

// hauteur de la zone "grand titre" qui scrolle et disparaît
const LARGE_HEADER_H = 92;
// hauteur de la small app bar fixe (sans safe area)
const SMALL_BAR_H = 56;

/** Icône de catégorie — fallback générique si non trouvée */
const CATEGORY_ICONS: Record<Exclude<Category, 'Tous'>, keyof typeof Ionicons.glyphMap> = {
  Parfums:       'flower-outline',
  Douche:        'water-outline',
  'Soin corps':  'sparkles-outline',
  Déodorants:    'wind-outline',
  Autres:        'ellipsis-horizontal-outline',
};

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Sauvage',                      brand: 'Dior',      category: 'Parfums',       price: 89.00, status: 'to_buy' },
  { id: '2', name: 'Men+Care Extra Fresh',          brand: 'Dove',      category: 'Douche',        price: 3.90,  status: 'to_buy' },
  { id: '3', name: 'Vinoperfect Exfoliant Glycol.', brand: 'Caudalie',  category: 'Soin corps',    price: 18.00, status: 'bought' },
  { id: '4', name: 'Invisible Clean 48h',           brand: 'Nivea',     category: 'Déodorants',    price: 4.50,  status: 'to_buy' },
  { id: '5', name: 'Crème Hydratante SPF 20',       brand: "L'Oréal",   category: 'Soin corps',    price: 12.90, status: 'to_buy' },
  { id: '6', name: 'L\'Homme',                      brand: 'YSL',       category: 'Parfums',       price: 74.00, status: 'to_buy' },
  { id: '7', name: 'Gel Douche Classique',          brand: 'Sanex',     category: 'Douche',        price: 2.80,  status: 'bought' },
];

// ─── ProductItem ──────────────────────────────────────────────────────────────
// Composant extrait pour respecter les règles de hooks (pas de hooks dans .map())
interface ProductItemProps {
  item: Product;
  onToggle: (id: string) => void;
  colors: ReturnType<typeof useColors>;
}

function ProductItem({ item, onToggle, colors }: ProductItemProps) {
  const isBought = item.status === 'bought';
  const iconName = CATEGORY_ICONS[item.category] ?? 'cube-outline';

  return (
    <Pressable
      onPress={() => onToggle(item.id)}
      style={({ pressed }) => [
        styles.item,
        { backgroundColor: colors.background, opacity: pressed ? 0.88 : 1 },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${item.name} par ${item.brand}, ${isBought ? 'acheté' : 'à acheter'}`}
    >
      {/* Photo / placeholder */}
      <View style={[styles.photo, { backgroundColor: colors.surfaceContainerLow }]}>
        <Ionicons name={iconName} size={22} color={colors.onSurfaceVariant} />
      </View>

      {/* Texte */}
      <View style={styles.itemBody}>
        <Text
          style={[
            styles.itemName,
            {
              color: isBought ? colors.onSurfaceVariant : colors.onSurface,
              textDecorationLine: isBought ? 'line-through' : 'none',
            },
          ]}
          numberOfLines={1}
        >
          {item.name}
        </Text>
        <Text style={[styles.itemSub, { color: colors.onSurfaceVariant }]} numberOfLines={1}>
          {item.brand} · {item.category}
        </Text>
        {item.price != null && (
          <View style={[styles.priceBadge, { backgroundColor: colors.tertiaryContainer }]}>
            <Text style={[styles.priceText, { color: colors.onTertiaryContainer }]}>
              {item.price.toFixed(2).replace('.', ',')} €
            </Text>
          </View>
        )}
      </View>

      {/* Checkbox — zone tactile 48×48 minimum (MD3) */}
      <TouchableOpacity
        onPress={() => onToggle(item.id)}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        style={styles.checkWrap}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isBought }}
        accessibilityLabel="Marquer comme acheté"
      >
        <View
          style={[
            styles.checkbox,
            isBought
              ? { backgroundColor: colors.primary, borderColor: colors.primary }
              : { backgroundColor: 'transparent', borderColor: colors.outline },
          ]}
        >
          {isBought && <Ionicons name="checkmark" size={14} color={colors.primaryForeground} />}
        </View>
      </TouchableOpacity>
    </Pressable>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
function EmptyState({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={styles.empty}>
      <View style={[styles.emptyIcon, { backgroundColor: colors.surfaceContainerLow }]}>
        <Ionicons name="bag-handle-outline" size={36} color={colors.onSurfaceVariant} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.onSurface }]}>
        Votre liste est vide
      </Text>
      <Text style={[styles.emptySub, { color: colors.onSurfaceVariant }]}>
        Appuyez sur + pour ajouter{'\n'}votre premier produit
      </Text>
    </View>
  );
}

// ─── SectionLabel ─────────────────────────────────────────────────────────────
function SectionLabel({ label, count, colors }: { label: string; count: number; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.sectionLabel, { backgroundColor: colors.surfaceContainerLow }]}>
      <Text style={[styles.sectionText, { color: colors.onSurfaceVariant }]}>
        {label}
      </Text>
      <View style={[styles.countBadge, { backgroundColor: colors.surfaceContainer }]}>
        <Text style={[styles.countText, { color: colors.onSurfaceVariant }]}>{count}</Text>
      </View>
    </View>
  );
}

// ─── Écran principal ──────────────────────────────────────────────────────────
export default function ListeScreen() {
  const insets  = useSafeAreaInsets();
  const colors  = useColors();
  const scrollY = useRef(new Animated.Value(0)).current;

  const [products, setProducts]               = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<Category>('Tous');

  // ── Filtrage + tri ──────────────────────────────────────────────────────────
  const filtered = selectedCategory === 'Tous'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const toBuy  = filtered.filter(p => p.status === 'to_buy');
  const bought = filtered.filter(p => p.status === 'bought');

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleToggle = (id: string) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, status: p.status === 'to_buy' ? 'bought' : 'to_buy' }
          : p
      )
    );
  };

  // ── Valeurs d'animation ──────────────────────────────────────────────────────
  const largeTitleOpacity = scrollY.interpolate({
    inputRange: [0, LARGE_HEADER_H * 0.65],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });
  const largeTitleTranslate = scrollY.interpolate({
    inputRange: [0, LARGE_HEADER_H],
    outputRange: [0, -18],
    extrapolate: 'clamp',
  });
  const smallTitleOpacity = scrollY.interpolate({
    inputRange: [LARGE_HEADER_H * 0.45, LARGE_HEADER_H],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const headerBgOpacity = scrollY.interpolate({
    inputRange: [0, LARGE_HEADER_H * 0.6],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const headerShadowOpacity = scrollY.interpolate({
    inputRange: [LARGE_HEADER_H * 0.8, LARGE_HEADER_H + 10],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  // ── Dimensions ──────────────────────────────────────────────────────────────
  // Sur web, Expo ajoute une barre de navigation de ~67px en haut
  const webTop    = Platform.OS === 'web' ? 67 : 0;
  const webBottom = Platform.OS === 'web' ? 34 : 0;
  const safeTop   = insets.top + webTop;
  const fixedBarH = safeTop + SMALL_BAR_H;
  // Hauteur de la nav bar du bas (~56dp) + espace pour le FAB (80dp)
  const bottomPad = insets.bottom + 56 + 80 + webBottom;

  // ── Données FlatList ─────────────────────────────────────────────────────────
  type ListItem =
    | { type: 'section'; label: string; count: number }
    | { type: 'product'; product: Product }
    | { type: 'empty' };

  const listData: ListItem[] = [];

  if (filtered.length === 0) {
    listData.push({ type: 'empty' });
  } else {
    if (toBuy.length > 0) {
      listData.push({ type: 'section', label: 'À acheter', count: toBuy.length });
      toBuy.forEach(p => listData.push({ type: 'product', product: p }));
    }
    if (bought.length > 0) {
      listData.push({ type: 'section', label: 'Achetés', count: bought.length });
      bought.forEach(p => listData.push({ type: 'product', product: p }));
    }
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>

      {/* ─── App bar fixe ──────────────────────────────────────────────────── */}
      <View
        style={[
          styles.fixedBar,
          { height: fixedBarH, paddingTop: safeTop },
        ]}
        pointerEvents="box-none"
      >
        {/* Fond qui apparaît au scroll */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: colors.background, opacity: headerBgOpacity },
          ]}
          pointerEvents="none"
        />
        {/* Séparateur bas qui apparaît au scroll */}
        <Animated.View
          style={[
            styles.barSeparator,
            { borderBottomColor: colors.outlineVariant, opacity: headerShadowOpacity },
          ]}
          pointerEvents="none"
        />
        {/* Contenu de la small app bar */}
        <View style={styles.barContent} pointerEvents="box-none">
          <Animated.Text
            style={[styles.smallTitle, { color: colors.onSurface, opacity: smallTitleOpacity }]}
          >
            NÉCESS.
          </Animated.Text>
          <TouchableOpacity
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityLabel="Rechercher"
          >
            <Ionicons name="search-outline" size={22} color={colors.onSurface} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ─── Liste scrollable ───────────────────────────────────────────────── */}
      <FlatList
        data={listData}
        keyExtractor={(item, index) => {
          if (item.type === 'product') return item.product.id;
          if (item.type === 'section') return `section-${item.label}`;
          return `empty-${index}`;
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: fixedBarH, paddingBottom: bottomPad },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            {/* Grand titre — scrolle et s'efface */}
            <Animated.View
              style={[
                styles.largeHeader,
                {
                  opacity: largeTitleOpacity,
                  transform: [{ translateY: largeTitleTranslate }],
                },
              ]}
            >
              <Text style={[styles.largeTitle, { color: colors.onSurface }]}>NÉCESS.</Text>
              <Text style={[styles.largeSubtitle, { color: colors.onSurfaceVariant }]}>
                Ma liste d'achat
              </Text>
            </Animated.View>

            {/* Filter chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {CATEGORIES.map((cat) => {
                const active = cat === selectedCategory;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active ? colors.secondary : colors.surfaceContainerLow,
                        borderColor:     active ? 'transparent' : colors.outlineVariant,
                      },
                    ]}
                  >
                    {active && (
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color={colors.secondaryForeground}
                        style={styles.chipCheck}
                      />
                    )}
                    <Text
                      style={[
                        styles.chipLabel,
                        { color: active ? colors.secondaryForeground : colors.onSurfaceVariant },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Séparateur */}
            <View style={[styles.fullDivider, { backgroundColor: colors.outlineVariant }]} />
          </View>
        }
        renderItem={({ item, index }) => {
          if (item.type === 'empty') {
            return <EmptyState colors={colors} />;
          }
          if (item.type === 'section') {
            return <SectionLabel label={item.label} count={item.count} colors={colors} />;
          }
          // product
          return (
            <>
              <ProductItem item={item.product} onToggle={handleToggle} colors={colors} />
              {/* Séparateur inter-items (sauf si la prochaine est une section/fin) */}
            </>
          );
        }}
        ItemSeparatorComponent={({ leadingItem }) => {
          if (!leadingItem) return null;
          // Pas de séparateur après une section label
          if (leadingItem.type === 'section') return null;
          return <View style={[styles.itemDivider, { backgroundColor: colors.outlineVariant }]} />;
        }}
      />

      {/* ─── FAB ────────────────────────────────────────────────────────────── */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primaryContainer,
            bottom: insets.bottom + 56 + 16 + webBottom,
          },
        ]}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Ajouter un produit"
      >
        <Ionicons name="add" size={28} color={colors.onPrimaryContainer} />
      </TouchableOpacity>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const F  = 'GeistSans-SemiBold';
const FR = 'GeistSans-Regular';

const styles = StyleSheet.create({
  screen: { flex: 1 },

  // ── App bar fixe ───────────────────────────────────────────────────────────
  fixedBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    zIndex: 10,
  },
  barSeparator: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  barContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  smallTitle: {
    fontFamily: F,
    fontSize: 18,
    letterSpacing: 0.5,
  },

  // ── Liste ──────────────────────────────────────────────────────────────────
  listContent: { flexGrow: 1 },

  // ── Grand titre (scroll) ───────────────────────────────────────────────────
  largeHeader: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 14,
    height: LARGE_HEADER_H,
  },
  largeTitle: {
    fontFamily: F,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  largeSubtitle: {
    fontFamily: FR,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 2,
    letterSpacing: 0.1,
  },

  // ── Filter chips ───────────────────────────────────────────────────────────
  chipsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipCheck: { marginRight: 6 },
  chipLabel: {
    fontFamily: F,
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0.1,
  },

  // ── Séparateurs ────────────────────────────────────────────────────────────
  fullDivider: { height: StyleSheet.hairlineWidth },
  itemDivider: { height: StyleSheet.hairlineWidth, marginLeft: 84 },

  // ── Section label ──────────────────────────────────────────────────────────
  sectionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionText: {
    fontFamily: F,
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  countBadge: {
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: 10,
  },
  countText: {
    fontFamily: F,
    fontSize: 11,
    letterSpacing: 0.5,
  },

  // ── Item produit ───────────────────────────────────────────────────────────
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 80,
  },
  photo: {
    width: 56,
    height: 56,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  itemBody: {
    flex: 1,
    marginLeft: 12,
    gap: 2,
  },
  itemName: {
    fontFamily: F,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.15,
  },
  itemSub: {
    fontFamily: FR,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  priceBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  priceText: {
    fontFamily: F,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.5,
  },
  checkWrap: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    flexShrink: 0,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── FAB ────────────────────────────────────────────────────────────────────
  fab: {
    position: 'absolute',
    right: 16,
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 6,
  },

  // ── État vide ──────────────────────────────────────────────────────────────
  empty: {
    alignItems: 'center',
    paddingTop: 72,
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontFamily: F,
    fontSize: 18,
    lineHeight: 28,
  },
  emptySub: {
    fontFamily: FR,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
