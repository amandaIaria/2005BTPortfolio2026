# Shrine Character Feature — Route and Component Map

## 1. Route-to-component map

|Browser URL|Route file|Page component|Main rendered component|
|---|---|---|---|
|`/shrines`|`src/routes/_app.shrines.index.tsx`|`ModernShrinesPage`|Shrine listing|
|`/shrines/:slug`|`src/routes/_app.shrines.$slug.index.tsx`|`ModernShrineDetailPage`|`ShrineDetail`|
|`/shrines/:slug/character`|`src/routes/_app.shrines.$slug.character.index.tsx`|`ModernShrineCharactersPage`|Character gallery|
|`/shrines/:slug/character/:characterName`|`src/routes/_app.shrines.$slug.character.$characterName.tsx`|`ModernShrineDetailCharacterPage`|`ShrineDetailCharacter`|

## 2. Route hierarchy

```
/_app
│
├── /shrines
│   └── ModernShrinesPage
│       └── Shrine listing
│
└── /shrines/$slug
    └── ShrineSlugLayout
        └── <Outlet />
        │
        ├── /shrines/$slug/
        │   └── ModernShrineDetailPage
        │       └── ShrineDetail
        │
        ├── /shrines/$slug/character/
        │   └── ModernShrineCharactersPage
        │       └── CharacterProfileCard
        │
        └── /shrines/$slug/character/$characterName
            └── ModernShrineDetailCharacterPage
                └── ShrineDetailCharacter
```

## 3. Component connection details

|Component|File|Responsibility|
|---|---|---|
|`ModernShrinesPage`|`packages/modern/src/pages/shrines-page.tsx`|Displays all shrines|
|`ModernShrineDetailPage`|`packages/modern/src/pages/shrine-detail-page.tsx`|Finds the shrine by slug and passes data to `ShrineDetail`|
|`ShrineDetail`|`packages/general-components/src/components/modern/shrine-detail.tsx`|Displays shrine details, content and gallery|
|`ModernShrineCharactersPage`|`packages/modern/src/pages/shrine-characters-page.tsx`|Finds the shrine's characters and displays their cards|
|`CharacterProfileCard`|`packages/general-components/src/components/modern/character-profile-card.tsx`|Displays an individual character preview and links to the profile|
|`ModernShrineDetailCharacterPage`|`packages/modern/src/pages/shrine-detail-character-page.tsx`|Finds a character using the shrine slug and character name|
|`ShrineDetailCharacter`|`packages/general-components/src/components/modern/shrine-detail-character.tsx`|Displays the full character profile|

## 4. Required route files

|Route file|Purpose|
|---|---|
|`src/routes/_app.shrines.$slug.tsx`|Parent layout; renders `<Outlet />`|
|`src/routes/_app.shrines.$slug.index.tsx`|Shrine detail route|
|`src/routes/_app.shrines.$slug.character.index.tsx`|Character gallery route|
|`src/routes/_app.shrines.$slug.character.$characterName.tsx`|Individual character profile route|

## 5. Example URLs

|Page|Example URL|
|---|---|
|Shrine detail|`/shrines/stargate`|
|Character gallery|`/shrines/stargate/character`|
|Individual character profile|`/shrines/stargate/character/sam`|

## 6. Important implementation notes

1. The `/$slug` route must act as a layout and render `<Outlet />`.
    
2. The shrine detail page must be assigned to the `/$slug/` index route.
    
3. The character gallery must retrieve characters belonging to the selected shrine.
    
4. Each character card must link to the corresponding individual character route.
    
5. The individual character page must find its character using both `slug` and `characterName`.
    
6. `ModernShrineDetailCharacterPage` and `ShrineDetailCharacter` must use matching prop names and types.
    
7. Regenerate `src/routeTree.gen.ts` using the project's normal TanStack Router generation process. Do not manually edit the generated file.
    
8. Keep route naming consistent. The current implementation uses singular `/character`, not plural `/characters`.
    

## 7. Expected navigation flow

```
Shrine Listing
    ↓
Shrine Detail
    ↓
Character Gallery
    ↓
Character Profile
```