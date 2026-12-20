# Story save section index

The reference layout has 38 Code blocks followed by 44 Script blocks. The number in the first column is the **absolute zero-based directory index**. Script ordinal zero starts at index 38. Match the group and identifier as well as the index when comparing layouts. The two root keys are `$0x7a47cb05` (Code) and `$0x24d043f2` (Script).

This is a field reference for app authors. A section name carries no edit permission. Only [these scoped requests](permissions.md) can reach a built-in operation. All other targets, including unknown keys and whole sections, stay closed to sideloaded apps.

The index uses structural identifiers from SaveRift’s 23 November 2026 JSAV v3 reference inventory. It contains no saved values, account identifiers or save contents. Section and field names are confirmed or likely labels from [Save Garage’s key list](https://github.com/NotHGM/save-garage/blob/60c7546279557b72b93d5385a8674f98139f04a2/engine/savekeys.py) by NotHGM, used with permission. See [Notice](https://github.com/NotHGM/save-garage/blob/60c7546279557b72b93d5385a8674f98139f04a2/NOTICE) and [license](https://github.com/NotHGM/save-garage/blob/60c7546279557b72b93d5385a8674f98139f04a2/LICENSE). Step names and usage notes also draw on the November outfit handoff, Josh’s stats findings, [Twist It](https://github.com/Joshhooger/twist-it-gta/tree/32a3fdd740a776972d2ff1ce411f16589dafc80c) and the reviewed Vice operations.

**66 named sections and 16 unnamed sections** appear in this reference. For an unnamed section the native identifier remains its name. Descriptive notes refer to observed fields. An unrecognized label stays unrecognized. Other saves may add or omit fields.

| Index | Group | Native ID | Section | Observations |
| ---: | --- | --- | --- | --- |
| [0](#block-0) | Code | `$0x029bbf82` | MasterVersion |  |
| [1](#block-1) | Code | `$0x6ac593ca` | FogOfWar |  |
| [2](#block-2) | Code | `$0x765fb4e3` | SimpleVariables |  |
| [3](#block-3) | Code | `$0xd3f59a5e` | — | Inventory groups, wallet and bank items, supplies, weapons and vehicle references |
| [4](#block-4) | Code | `$0x6df5d2cf` | — | Packed unlock items |
| [5](#block-5) | Code | `$0x7f587594` | — | Packed unlock items |
| [6](#block-6) | Code | `$0x038b7dfc` | — | Packed unlock items |
| [7](#block-7) | Code | `$0x84ca8078` | — | Packed unlock items |
| [8](#block-8) | Code | `$0x148e710f` | — | New unlock markers |
| [9](#block-9) | Code | `$0x7dae2735` | MiniMap |  |
| [10](#block-10) | Code | `$0xe528fe31` | PlayerPed |  |
| [11](#block-11) | Code | `$0xdbf71c51` | — | Discovery flags including weapon availability |
| [12](#block-12) | Code | `$0x56e4cf96` | PersChars |  |
| [13](#block-13) | Code | `$0x00894282` | StuntJumps |  |
| [14](#block-14) | Code | `$0x9eb34864` | RadioStations |  |
| [15](#block-15) | Code | `$0x72194fcc` | Garages |  |
| [16](#block-16) | Code | `$0x7e56d644` | Vehicles |  |
| [17](#block-17) | Code | `$0xc3fe6d91` | PersistentDataStore |  |
| [18](#block-18) | Code | `$0xb2a81841` | Camera |  |
| [19](#block-19) | Code | `$0x227edfca` | AIDialogue |  |
| [20](#block-20) | Code | `$0x3000010d` | Challenges |  |
| [21](#block-21) | Code | `$0xe4fcc5fa` | — | Collectibles, timestamps and state flags |
| [22](#block-22) | Code | `$0x5399d3f4` | Persistence |  |
| [23](#block-23) | Code | `$0xb86613ff` | Audio |  |
| [24](#block-24) | Code | `$0xfdc1a7e8` | Factions |  |
| [25](#block-25) | Code | `$0xba7a26ca` | ContentPools |  |
| [26](#block-26) | Code | `$0xe576e2f2` | — | Flags and owner |
| [27](#block-27) | Code | `$0x8496351d` | ContentTags |  |
| [28](#block-28) | Code | `$0x940e954d` | Discovery |  |
| [29](#block-29) | Code | `$0x749dffa7` | — | Cooldowns |
| [30](#block-30) | Code | `$0x22a87829` | PlayerCharacter |  |
| [31](#block-31) | Code | `$0xdee848ca` | Enterprises |  |
| [32](#block-32) | Code | `$0x996ec08e` | Photos |  |
| [33](#block-33) | Code | `$0xf3b0a9d2` | InGameMedia |  |
| [34](#block-34) | Code | `$0xf3401149` | NonInteractiveEvents |  |
| [35](#block-35) | Code | `$0x3a4cbf5d` | Robbery |  |
| [36](#block-36) | Code | `$0x0635cbd9` | — | Typed statistics and character progression |
| [37](#block-37) | Code | `$0x9653b39d` | PlayerAppearance |  |
| [38](#block-38) | Script | `$0xd9851844` | ScriptFlow |  |
| [39](#block-39) | Script | `$0xbb410330` | — | Objective labels and completion |
| [40](#block-40) | Script | `$0xb9d00096` | ScriptCellphoneGallery |  |
| [41](#block-41) | Script | `$0x94038a79` | ScriptNewsApp |  |
| [42](#block-42) | Script | `$0x557e6aef` | ScriptSocialMedia |  |
| [43](#block-43) | Script | `$0xd78473bf` | ScriptTextMessage |  |
| [44](#block-44) | Script | `$0xc2789fda` | — |  |
| [45](#block-45) | Script | `$0x96f1a1c3` | ScriptCellphoneSim |  |
| [46](#block-46) | Script | `$0xbc20f32c` | — | Dynamic locations |
| [47](#block-47) | Script | `$0xc5c89169` | ScriptContentPersistent |  |
| [48](#block-48) | Script | `$0x63872e4a` | ScriptPersistentProps |  |
| [49](#block-49) | Script | `$0x7459c1a4` | ScriptShops |  |
| [50](#block-50) | Script | `$0x6296c122` | ScriptBankLedger |  |
| [51](#block-51) | Script | `$0xdd2f5bec` | ScriptFence |  |
| [52](#block-52) | Script | `$0xe20d2759` | ScriptOutfits |  |
| [53](#block-53) | Script | `$0x46f14889` | ScriptCharacterPhysique |  |
| [54](#block-54) | Script | `$0x39f9d084` | ScriptVehicleTracking |  |
| [55](#block-55) | Script | `$0x8f773abc` | ScriptArcadeGames |  |
| [56](#block-56) | Script | `$0xd7bab5ff` | ScriptEntityInteraction |  |
| [57](#block-57) | Script | `$0xa59a2a6d` | ScriptAmbientInteraction |  |
| [58](#block-58) | Script | `$0xf0e30b1d` | ScriptTutorials |  |
| [59](#block-59) | Script | `$0x86572177` | ScriptAmbientObjective |  |
| [60](#block-60) | Script | `$0x20c37cf5` | ScriptAppearanceDirector |  |
| [61](#block-61) | Script | `$0xe9bcf3c7` | ScriptHeist |  |
| [62](#block-62) | Script | `$0x138c815f` | ScriptLaw |  |
| [63](#block-63) | Script | `$0xec2a7ce9` | ScriptInitialSpawn |  |
| [64](#block-64) | Script | `$0xf74954e3` | ScriptPlayerCharacterSchedule |  |
| [65](#block-65) | Script | `$0x5299e475` | ScriptGameCompletion |  |
| [66](#block-66) | Script | `$0xa9bfefa7` | — |  |
| [67](#block-67) | Script | `$0xe83610aa` | ScriptMissionChallenges |  |
| [68](#block-68) | Script | `$0xc99f0815` | — | Source and target content |
| [69](#block-69) | Script | `$0x82d20a80` | ScriptCachedTimer |  |
| [70](#block-70) | Script | `$0xe239d1ec` | ScriptUGCPhotos |  |
| [71](#block-71) | Script | `$0x4d0260c2` | ScriptPartnerSwitcher |  |
| [72](#block-72) | Script | `$0x822c98af` | ScriptPartnerFencing |  |
| [73](#block-73) | Script | `$0x930cf081` | ScriptTemperament |  |
| [74](#block-74) | Script | `$0x4bd07eca` | ScriptVehicleSummoner |  |
| [75](#block-75) | Script | `$0xf7b54200` | ScriptMediaDisplay |  |
| [76](#block-76) | Script | `$0x8aea0b6b` | ScriptSportsActivities |  |
| [77](#block-77) | Script | `$0xded7dcd6` | ScriptTimeOfDayCheckpoint |  |
| [78](#block-78) | Script | `$0x56115c7a` | ScriptChitChat |  |
| [79](#block-79) | Script | `$0x1f85d07f` | ScriptItemEffect |  |
| [80](#block-80) | Script | `$0x658093ff` | ScriptPodcastEpisode |  |
| [81](#block-81) | Script | `$0x1ed95b5e` | ScriptRadioFlow |  |

## Working across sections

- **Money** uses inventory groups in block 3. Wallet statistics in 36 and the shared ledger in 50 are related. A numeric field in isolation cannot describe a valid balance change.
- **Health, relationships and physique** are distinct. Active health belongs to 10. Character attributes and the relationship score are in 30. Typed stats in 36 include integer, float and 64-bit tables. Check 53 for physique state. Bar capacities, ranks and transient meters are different values.
- **Wardrobe and model fitting** share the character context. In 37 the ordered pieces of a complete saved outfit are separate from its armour parts. Outfit registration in 52 is distinct. Model and salon try-ons on a linked save are visual previews.
- **Vehicles** combine inventory references in 3, parking in 15 and packed records in 16. Summoning and tracking have separate script blocks. Fuel access never grants a location, plate or inventory edit.
- **Weapons** use inventory records and availability flags in 11. Map coverage in 1, discovery in 28 and completion in 65 are independent.

## Fields by block

This is a deduplicated list of field identifiers observed within each block. Each row groups keys by membership, without inferring paths or array indices. Of 736 distinct inner field identifiers, 525 have name matches. No per-player data is included.

### Block 0

Code · `$0x029bbf82` · MasterVersion

- `$0x2d2c7d8c` · labeledBuildVersion
- `$0x2e4a1cda` · saveVersion

### Block 1

Code · `$0x6ac593ca` · FogOfWar

- `$0x3521b964` · dataVersion
- `$0x31bfd061`
- `$0xbf2c8a79`
- `$0x9e96c714` · regionType

### Block 2

Code · `$0x765fb4e3` · SimpleVariables

- `$0xc8893d05` · GameClockHour
- `$0xfb8c5018` · GameClockMinute
- `$0xae65d6cb` · GameClockSecond
- `$0xdbcb068b` · GameClockDay
- `$0xbb64a995` · GameClockMonth
- `$0x9ebbbabf` · GameClockYear
- `$0xa3808255` · moneyCheated
- `$0xe8471315` · PlayerFlags
- `$0xd0186cd3` · WeatherTypeSeason
- `$0x48981adb` · WeatherTypeCycle
- `$0xab38329c`
- `$0x8cccf0f3`
- `$0x0cce030c` · SpGameIdHigh
- `$0xdda9b934` · SpGameIdLow

### Block 3

Code · `$0xd3f59a5e`

- `$0x789bdd41` · Inventories
- `$0x3e226822` · InventoryId
- `$0xfc8f2620`
- `$0xb4bfeab1` · Guids
- `$0xc5730137` · ParentGuidIndices
- `$0xbe8e255c` · ItemIds
- `$0x12ae4287` · SlotIds
- `$0xe3fead7a` · Quantities
- `$0x63b44f39` · EquippedFlags
- `$0x6ebbccb1`
- `$0x3ac987de` · ModShops
- `$0xc63eb2eb` · ParkingSpots
- `$0x851442d9` · SerialNumbers
- `$0xb3d46c50`
- `$0xa5a2cfed`
- `$0xd65b1f97` · SaveKeys
- `$0x28ce0fff` · VehicleBitSets
- `$0xfb1eff6a` · Owners
- `$0xb4ca9f4d` · Properties
- `$0xa0481ea1` · RepairCosts
- `$0xcba9e511` · OriginalPresets
- `$0x953769aa`
- `$0x6a775761` · LastRadioStations
- `$0xc500ddf4`
- `$0x4b22373a` · DamageModes
- `$0xc0251e62` · AttachPoints
- `$0x73d707b5`
- `$0xce559722` · Locations
- `$0x37cd3fc1` · SourceLocations
- `$0xc84eb3e9` · IsFavouriteFlags
- `$0x0882cd47`
- `$0x590ad213`
- `$0x9098d12e`
- `$0x9dac6294` · WearStatusHashes
- `$0x1085013f`
- `$0x98874c72` · Names
- `$0xabb1e011` · Items
- `$0xd558e4da` · ParentGuids
- `$0x767f4a33`
- `$0x1234eb01` · AwardIds
- `$0x1085b437`
- `$0x62edb0ef` · OwnedWeaponsHistory
- `$0x3521b964` · dataVersion

### Block 4

Code · `$0x6df5d2cf`

- `$0xc17a88eb` · UnlockItemHashArray
- `$0xd681b464` · UnlockItemPackedDataArray
- `$0x56585b94` · BlockIndex

### Block 5

Code · `$0x7f587594`

- `$0xc17a88eb` · UnlockItemHashArray
- `$0xd681b464` · UnlockItemPackedDataArray
- `$0x56585b94` · BlockIndex

### Block 6

Code · `$0x038b7dfc`

- `$0xc17a88eb` · UnlockItemHashArray
- `$0xd681b464` · UnlockItemPackedDataArray
- `$0x56585b94` · BlockIndex

### Block 7

Code · `$0x84ca8078`

- `$0xc17a88eb` · UnlockItemHashArray
- `$0xd681b464` · UnlockItemPackedDataArray
- `$0x56585b94` · BlockIndex

### Block 8

Code · `$0x148e710f`

- `$0x3d41a182` · UnlocksMarkedNew

### Block 9

Code · `$0x7dae2735` · MiniMap

- `$0x908e0d6f` · PlayerMarkerList

### Block 10

Code · `$0xe528fe31` · PlayerPed

- `$0x4e97df33`
- `$0x0c928991` · Position
- `$0x2b1468f0`
- `$0x0834e1d0` · fHealth
- `$0x4802abf7` · fMaxHealth
- `$0x1ab99a0d` · ProjDecalPerSessionRandomSeed
- `$0x1b02caf4` · DiscoverableMemoryData

### Block 11

Code · `$0xdbf71c51`

- `$0x1b02caf4` · DiscoverableMemoryData
- `$0x53786a88` · DiscoverableType
- `$0x872289a1` · NameHashes
- `$0x4b621302` · Flags

### Block 12

Code · `$0x56e4cf96` · PersChars

- `$0xcb9a5ac1` · PackedDecalArray
- `$0xf4a5b041` · posAndRadius
- `$0x2aa50671` · textureScale
- `$0xca6f9daa` · displacementRadius
- `$0x869fa957` · displacement
- `$0x942ad2e8` · discardLevel
- `$0xfca27961` · normalX
- `$0x0eb31d82` · normalY
- `$0x9567aaed` · normalZ
- `$0x02f4d220` · tangentX
- `$0x4e02682e` · tangentY
- `$0x20418cad` · tangentZ
- `$0x77dd4010` · rotation
- `$0xdf6c82e6` · age
- `$0x989020e4` · packName
- `$0xbdd63bb7` · persCharName
- `$0x54dc6dce` · projDecalName
- `$0xca4ba271` · boneId
- `$0x5d1ec27e` · flipH
- `$0x5d25c290` · flipV
- `$0xf3041fc4`
- `$0x11aa129d` · ReviveInfos
- `$0x24447d1b` · DeathInfos
- `$0xd8469403` · PersCharName
- `$0x1f9173b0`

### Block 13

Code · `$0x00894282` · StuntJumps

- `$0x5e5f88c2` · bActive

### Block 14

Code · `$0x9eb34864` · RadioStations

- `$0x1d8112f1` · NewsStoryState
- `$0xd92a3060`
- `$0xb850c717`
- `$0x2a02e6b1` · RadioCategoryNameHash
- `$0x1e5515c5` · HistorySpace
- `$0x8df2d2fd` · RadioStationNameHash
- `$0x37d7b549` · ListenTimer
- `$0x8460e9aa` · CurrentTrackNameHash
- `$0xe935988b` · CurrentTrackCategoryNameHash
- `$0x552dcc09` · PrespawnedMaxRate
- `$0x59d49364`
- `$0xb04c93ed` · DjSpeechHistory

### Block 15

Code · `$0x72194fcc` · Garages

- `$0x58daf7c3` · SafeHouses
- `$0x828f2b13` · SavedGarages

### Block 16

Code · `$0x7e56d644` · Vehicles

- `$0x74b31be3` · vehicles
- `$0x1b60404d` · id
- `$0x68c27e33` · version
- `$0x5405a4f4` · crc
- `$0x08ccb621` · bytes

### Block 17

Code · `$0xc3fe6d91` · PersistentDataStore

- `$0x60c3329f` · persistentData
- `$0x480e823e`
- `$0xe0e06c09`

### Block 18

Code · `$0xb2a81841` · Camera

- `$0x9c736ae5`
- `$0xc193844c`
- `$0x5202d89d`
- `$0xb43564ac`
- `$0xa7718e06`
- `$0xd3fafe6e`

### Block 19

Code · `$0x227edfca` · AIDialogue

- `$0x5ee51a69`
- `$0x27a470c4` · ProcmissionCompletionTimestampArray

### Block 20

Code · `$0x3000010d` · Challenges

- `$0xd0372968` · codeVersion
- `$0x0d01aa6b` · savedChallengeSets
- `$0xe3232852` · challengeSetId
- `$0x272d68ad` · savedChallenges
- `$0xb7440b46` · pSaveParam
- `$0xb96168ee` · challengeId
- `$0x5b6d61b8` · isComplete
- `$0x7f35e4f5` · score
- `$0x371c022c` · sourceId
- `$0xf489d8ba` · BaseId
- `$0xf50c1b43` · ItemId
- `$0x24d122e8` · Scope
- `$0xa0f018c6` · saveParams
- `$0xbf2c8a79`

### Block 21

Code · `$0xe4fcc5fa`

- `$0xd0372968` · codeVersion
- `$0xbc515b02` · UniqueCollectibles
- `$0x2c99b768` · keys
- `$0xa7cc5745` · timestampsSec
- `$0xcab27d5f` · stateFlags
- `$0xa474d047` · InfiniteCollectibles
- `$0x69e24cfe` · foundCounts
- `$0x9607f9af` · turnedInCounts

### Block 22

Code · `$0x5399d3f4` · Persistence

- `$0x3521b964` · dataVersion
- `$0xf4d28191` · GuidData
- `$0xd8cbe729` · Guid
- `$0x041e46a6` · ExpirationIndex
- `$0xfdc448ec` · ClearIndex
- `$0xe3c18ce6` · BoneIndex
- `$0xc70b07dd` · ContainerIndex
- `$0xba974a88` · ExpirationData
- `$0x1831000b` · TimestampInSeconds
- `$0xea54ae2c` · DurationInDays
- `$0x0de70dd3`
- `$0x1abb83d2` · ClearData
- `$0x00e97e62` · Archetype
- `$0x0c928991` · Position
- `$0x4b621302` · Flags
- `$0x96fbfaaf` · BoneData
- `$0x410c5e08` · BoneId
- `$0x38a05778` · Ratio
- `$0xc79e0379` · NextIndex
- `$0xd264d756` · bEnd
- `$0xed72c8f1` · ContainerData
- `$0xc846ab4d` · LootedMask
- `$0x7efea5a0` · Layout
- `$0x5299bbe4` · GlobalSlot
- `$0x485a4436` · BoneOffset
- `$0xc8893d05` · GameClockHour
- `$0xfb8c5018` · GameClockMinute
- `$0xae65d6cb` · GameClockSecond
- `$0xdbcb068b` · GameClockDay
- `$0xbb64a995` · GameClockMonth
- `$0x9ebbbabf` · GameClockYear

### Block 23

Code · `$0xb86613ff` · Audio

- `$0xd15a5287` · SoundVariableData
- `$0x09244cb9` · AmbientZoneData
- `$0x21fa44eb` · ZoneVariables
- `$0x179de28f` · ZoneNameHash
- `$0x2777c4ad` · ZoneStatePersistent
- `$0xa31128e4` · ScenarioPlaylistHistory

### Block 24

Code · `$0xfdc1a7e8` · Factions

- `$0x3521b964` · dataVersion
- `$0xb411fa7e` · Data
- `$0x4d9f5eb0` · EntityHeat

### Block 25

Code · `$0xba7a26ca` · ContentPools

- `$0x86ed7191` · contentPoolStates
- `$0x9147ec30` · poolUnlocks
- `$0xee18971a` · contentUnlocks

### Block 26

Code · `$0xe576e2f2`

- `$0xb75e2e50`
- `$0x67d26872` · flags
- `$0x8c060170` · owner

### Block 27

Code · `$0x8496351d` · ContentTags

- `$0x87fcfc4b` · ActiveContentTags
- `$0x964561c1` · TagId
- `$0xc4a17a2d`
- `$0x75ccd129`

### Block 28

Code · `$0x940e954d` · Discovery

- `$0x78807d00` · Discovered
- `$0x713b0597`
- `$0xacec22be` · Name
- `$0x9525e813` · Hash
- `$0x49946b40` · LegacyDiscovered
- `$0xe7c7e525` · FlagState
- `$0x56df0684` · StateFlags
- `$0x84a65919` · DiscoveryOrder
- `$0x07d61ade` · IsCheckPointSave

### Block 29

Code · `$0x749dffa7`

- `$0xc7328abf` · CooldownGroups
- `$0x98874c72` · Names
- `$0x3fe7456c` · ExpireTimes
- `$0x4eaa5ba8` · FamilyCooldowns
- `$0x126c38b0` · FamilyNames
- `$0x2db5fcdb` · VariationIndices
- `$0x3e37b632` · Categories
- `$0x4355c489` · FamilyEngagement
- `$0x781a1d67` · AttractCounts
- `$0xda3b659a` · EngageCounts
- `$0x144f6d73` · ExhaustCounts
- `$0x948aee30`

### Block 30

Code · `$0x22a87829` · PlayerCharacter

- `$0xdad204f6` · attributeSet
- `$0xacec22be` · Name
- `$0x3f3df076`
- `$0x749dbb9e` · attributes
- `$0x177caa16`
- `$0x5a5b3473`
- `$0xab1347a3` · relationship
- `$0x4dd72bd6` · relationshipJason
- `$0x3ad16e12` · relationshipLucia
- `$0x41319109` · relationshipScriptCap
- `$0xe32a3fbf` · relationshipScriptLowerCap
- `$0x650b110b` · relationshipLevel
- `$0xa166f47a` · relationshipDisabled
- `$0x5a51aa09` · relationshipLocked

### Block 31

Code · `$0xdee848ca` · Enterprises

- `$0xb411fa7e` · Data
- `$0xe30a73b2` · Id
- `$0x943db143` · Status
- `$0xbb844da3` · VisitIndex
- `$0x09dc9dac`
- `$0x1bf795a5`
- `$0x917ad392` · EngagedTimestamp
- `$0xa515c4cc` · AttackedTimestamp
- `$0xe3dfd9a4` · RobbedTimestamp
- `$0x975bce26` · CooldownTimestamp
- `$0x61616409` · RecoveryTimestamp
- `$0x7145cc56` · RestockTimestamp
- `$0x03ba57ab` · TipId
- `$0x8182a437`
- `$0x716d040c`
- `$0x4d168bcb` · VisitMemory
- `$0x175686aa` · ContentFlags
- `$0x0a2e4b1c`
- `$0x7b0409ef` · TasksUnlocked
- `$0xd17401d0` · Tasks
- `$0x3ee0477d` · GangsData
- `$0xbbedf3bc` · IsKnown
- `$0xd483411d` · EscalationTimestamp
- `$0xb3d8cbee` · EscalationTargets
- `$0xac9c1132` · EscalationSource

### Block 32

Code · `$0x996ec08e` · Photos

- `$0xd85f622f` · photoIds
- `$0xf4e53011` · Value
- `$0x475340b7`

### Block 33

Code · `$0xf3b0a9d2` · InGameMedia

- `$0x67035813` · ExhaustData
- `$0x0c43340f` · BinkName
- `$0xb6929ed2` · ExhaustTimestamp

### Block 34

Code · `$0xf3401149` · NonInteractiveEvents

- `$0x949693be` · InstanceCooldowns
- `$0xc82b5cf9`

### Block 35

Code · `$0x3a4cbf5d` · Robbery

- `$0x3521b964` · dataVersion
- `$0xb4475960` · History
- `$0x205b6247`
- `$0xa3ae1222` · Robbers
- `$0x52f97399` · Timestamp
- `$0x3f668e15` · CCTVData
- `$0xd05327ee` · SafeData
- `$0xcf0f8527` · DoorPanelData
- `$0x28e017d8`
- `$0x874f575a`
- `$0x2f3d7ea9`
- `$0x0a98b653` · AlarmTriggerData
- `$0x3dbcf2f4` · Index
- `$0x53261866` · State
- `$0x986a0c3f`
- `$0xc97144d3` · LocationRecords
- `$0x018b370f` · FactionID
- `$0x0c928991` · Position
- `$0xfb87ee78`
- `$0xb66a6d72` · RecoveryType
- `$0x5f642e1b` · Brand
- `$0xb90290fe` · Records
- `$0xd7a98cee` · Severity
- `$0x4803c017`
- `$0x68a2234a` · KeyCodes
- `$0x1f408c3a` · Seed
- `$0xb220f630` · Revisions
- `$0x8f0ae8eb` · Knowledge
- `$0x2465df74` · Handlers
- `$0xef3665c9` · Type
- `$0xb411fa7e` · Data

### Block 36

Code · `$0x0635cbd9`

- `$0x085ee24c` · IntData
- `$0x92f37a48` · baseIds
- `$0x4d20ff5b` · itemIds
- `$0x46be9d78` · scopes
- `$0x450ce2f0` · DataValues
- `$0x0d49085d` · FloatData
- `$0x77096582` · BoolData
- `$0x21b27639` · StringData
- `$0x456ae73c` · UInt8Data
- `$0xa17a2c2b` · UInt16Data
- `$0x40ee3695` · UInt32Data
- `$0x97232209` · UInt64Data
- `$0x35e4daa8` · Int64Data
- `$0x50983a95` · UniqueBaseIds
- `$0x592f1d24` · UniqueItemIds
- `$0xe93457ea` · UniqueScopes
- `$0xd0372968` · codeVersion

### Block 37

Code · `$0x9653b39d` · PlayerAppearance

- `$0x32fe6867` · PlayerSavedOutfits
- `$0x05d6ce7c` · SavedOutfits
- `$0xfb5bb20d` · IncludedKits
- `$0x65121749` · KitName
- `$0x3eaddcd7` · StateName
- `$0x890aca98` · KitPedDefinitions
- `$0xce95106e`
- `$0xd690d968`
- `$0x6a7e136d` · ActiveOutfitSlot
- `$0x8272bc03` · PreferredActiveOutfitSlot
- `$0x5e8a4ee1` · ArmourParts
- `$0x45b925e3` · fArmour
- `$0x9f8e2fa0` · fMaxArmour
- `$0x8034969a`
- `$0x65be54f8` · bCachedArmourValues
- `$0x80f2b967` · ProjDecalDataList
- `$0xcabbe057`
- `$0x080eec39` · TemplateName
- `$0xebacf18c` · States
- `$0x46d26d93`
- `$0xe7cb9e1b` · Asset
- `$0x41acf8eb` · Drawable
- `$0xead733fc` · Albedo
- `$0xd689b17f` · Normal
- `$0x9d1000d8` · Material
- `$0xb70a22c1` · AssetSubTypeMap
- `$0x1d52bc91` · KitLayer
- `$0x83698d93` · ToStateNames
- `$0x35ff19d7`
- `$0x3b7601de`
- `$0x7e43b9a9`
- `$0x12f85293` · PropertyTags
- `$0x063fa3f2` · Item
- `$0xb53667be` · Category
- `$0x5ecf9331` · Palette
- `$0xc4d75d79` · Tint0
- `$0xf4fb3dec` · Tint1
- `$0xab5d2a85` · Tint2
- `$0xa41d353b` · LODMask
- `$0xe13ebaf8` · GarmentPreset
- `$0x9a289423` · PropertyTagsInt
- `$0x86a96822` · RPGData
- `$0x800aa2ed` · MakeupKit
- `$0xf81f6a06`
- `$0x0a320cad` · SweatScale
- `$0x1fb56dd2`
- `$0x2fd8f0da` · WetnessWhole
- `$0xc769678b` · WetnessRain
- `$0xb7389809` · WetnessHair
- `$0x7f35453e` · DirtinessSkin
- `$0x00621e80` · Dirtiness
- `$0xfb82c1d0`
- `$0x3d5b2169`
- `$0xd23696be` · CurrentLevel
- `$0x2fac2352`
- `$0xda6c7318`
- `$0x2e28c832`

### Block 38

Script · `$0xd9851844` · ScriptFlow

- `$0x45a134ec`
- `$0xb1c573d9` · FlowSaveData
- `$0x34a340f1` · FlowStateSaveData
- `$0x53149a19` · Version
- `$0xe30a73b2` · Id
- `$0xacec22be` · Name
- `$0x8ef931f5` · IsRunning
- `$0x35500787`
- `$0x0b7eba0f`
- `$0xaabfe8db` · FlowCommandSaveData
- `$0xfd24cf9c` · ActivationCount
- `$0x7c27f103` · TriggeredResults
- `$0xe528edb8` · FlowNodeSaveData
- `$0xab5cbcd4` · FlowActivationEntrySaveData
- `$0xa809de4f`
- `$0x0ecd6383` · TriggeredResult
- `$0x0ca56c64` · LastActivationIndex
- `$0x7abacb52` · FlowOperationEntrySaveData
- `$0x58b8514d`
- `$0x4c968e5e`
- `$0x93206268`
- `$0x7ba4461c` · ContentId
- `$0xd0b8cea6`

### Block 39

Script · `$0xbb410330`

- `$0x45a134ec`
- `$0x17c865dc`
- `$0x4fadc447` · ObjectiveLabel
- `$0x212d5801`
- `$0x6b5e08c1` · Completed

### Block 40

Script · `$0xb9d00096` · ScriptCellphoneGallery

- `$0x45a134ec`
- `$0x699c308d` · GalleryAlbumSaveData
- `$0xc4aa2ba0` · AlbumName
- `$0x6b11159f` · PhotosBitset
- `$0x67cb23ad` · GalleryStateSaveData
- `$0x53149a19` · Version

### Block 41

Script · `$0x94038a79` · ScriptNewsApp

- `$0x45a134ec`
- `$0xfd98f03c` · NewsArticleSaveData
- `$0x4e58752b` · ArticleId
- `$0x6fe7bcc4` · postFlags
- `$0x0acab837` · BreakingNewsArticleSaveData

### Block 42

Script · `$0x557e6aef` · ScriptSocialMedia

- `$0x45a134ec`
- `$0x009680f7` · SocialMediaAmbientSaveData
- `$0x53149a19` · Version
- `$0xbd63ec24`
- `$0x362c6e84` · SocialMediaAccountSaveData
- `$0x4353468b` · AccountId
- `$0xcb172033`
- `$0x480afae2` · SocialMediaPostSaveData
- `$0x08a36043` · PostId
- `$0x56350faf` · PostStateFlags
- `$0x86d3b6b4`
- `$0x42766640`
- `$0x41396e77`
- `$0x58dbe7f0`
- `$0x0cf15989` · PostIndex

### Block 43

Script · `$0xd78473bf` · ScriptTextMessage

- `$0x45a134ec`
- `$0x87818725`
- `$0x53149a19` · Version
- `$0x2c453141` · TextMessageSaveData
- `$0x9525e813` · Hash
- `$0x943db143` · Status
- `$0x9f05e695` · TextMessageThreadSaveData

### Block 44

Script · `$0xc2789fda`

- `$0x45a134ec`
- `$0xcbb26d47`
- `$0xc65fa695`
- `$0xcf1a8ccb`
- `$0xbda4cbea`
- `$0xe850a1ee`
- `$0xc407d042`
- `$0xb2cf327c`
- `$0xb620508a`

### Block 45

Script · `$0x96f1a1c3` · ScriptCellphoneSim

- `$0x45a134ec`
- `$0x30aa3b16` · SimStateSaveData
- `$0xdba48883` · SimId
- `$0x13964c2c`
- `$0x11b4931e`
- `$0xdc742dba` · RingtoneId
- `$0x056fb7e4` · ThemeId
- `$0x6db1bf25`
- `$0x553929af`
- `$0x3c6eac0e` · ContactSaveData
- `$0xd9cd190c` · ContactId
- `$0x6c35465f` · TargetSimIds
- `$0x26ca8c5c` · IsSuggestedContact

### Block 46

Script · `$0xbc20f32c`

- `$0x45a134ec`
- `$0xbfdf9444` · DynamicLocationSaveData
- `$0x6098a50e` · Key
- `$0x3c85972d` · Location
- `$0xdff529d8`

### Block 47

Script · `$0xc5c89169` · ScriptContentPersistent

- `$0x45a134ec`
- `$0xa9539d28` · ContentPersistentKeyData
- `$0xe9cc961a` · ContentPersistentIntData
- `$0x5eab02bd` · ContentPersistentLongData
- `$0xc4287722` · ContentPersistentFloatData
- `$0xfeb80b6f` · ContentPersistentBoolData
- `$0xd29fa8c4` · ContentPersistentVec3Data
- `$0x0dc96cf9` · ContentPersistentGuidData
- `$0x0924889d` · GlobalPersistentIntData
- `$0x6098a50e` · Key
- `$0xf4e53011` · Value
- `$0x0b11582f` · GlobalPersistentLongData
- `$0xd2542122` · GlobalPersistentFloatData
- `$0x7e28a2a9` · GlobalPersistentBoolData
- `$0xa4618110` · GlobalPersistentVec3Data
- `$0xd67c4a3d` · GlobalPersistentGuidData

### Block 48

Script · `$0x63872e4a` · ScriptPersistentProps

- `$0x45a134ec`
- `$0xd18d6ae9` · PersistentPropConfigSaveData
- `$0x70f131eb` · PersistentPropManagerSaveData
- `$0xb442a806` · Config
- `$0x8fee59af` · DefaultPosition
- `$0x2717a354` · DefaultRotation
- `$0x94d6f0ef` · Modelname
- `$0x4b621302` · Flags
- `$0xf24e7aeb` · ResetDistance
- `$0x0c928991` · Position
- `$0x8d559faf` · Rotation
- `$0xe30a73b2` · Id

### Block 49

Script · `$0x7459c1a4` · ScriptShops

- `$0x45a134ec`
- `$0x94a43d30`
- `$0x94c33bd6` · ShopId
- `$0xfbb300dc` · Tip
- `$0x322ce802`
- `$0x22bd28d7` · AllDisabled
- `$0x1f2ee471` · ShopOverrideSaveData
- `$0xc2e5dc0d` · OverrideFileId
- `$0x30b2b9d2` · DisabledShopTypesEntrySaveData
- `$0xe30a73b2` · Id
- `$0x87ffdb7d` · DisabledShopEntrySaveData
- `$0x0328bf05` · ShopIntroTutorialSaveData
- `$0x36671760` · TutorialSeenCount

### Block 50

Script · `$0x6296c122` · ScriptBankLedger

- `$0x45a134ec`
- `$0x92a8e532`
- `$0x9d8e7980` · EntryId
- `$0x6d0bd92f` · OwnerInventoryId
- `$0xf0e40798` · TransactionInitiator
- `$0x37f7ebed`
- `$0xd876c338` · BusinessLabel
- `$0xcfcdc72c` · ShopType
- `$0x706a1287` · IconTexture
- `$0xa662d8be` · Delta
- `$0x818f6f6d` · Balance
- `$0x1d8ea5ae`
- `$0x1e1e8a08` · BankLedgerHistoryEntrySaveData
- `$0xf4a14422` · BankLedgerSavingsHistoryEntrySaveData
- `$0x61b52c47`
- `$0xef3665c9` · Type
- `$0x432b921c` · FaceValue

### Block 51

Script · `$0xdd2f5bec` · ScriptFence

- `$0x45a134ec`
- `$0x11e36f92` · FenceSaveDataEntry
- `$0xf68bba48` · FenceKey
- `$0xa85f3ea6`
- `$0xef6ebbbd`
- `$0xce46c147`
- `$0xb6522200`
- `$0x4961e650`
- `$0xd48c64b7`
- `$0xab0f3296` · SavedFlags
- `$0x51203767`
- `$0x3eb2409a`
- `$0x33d153a9`
- `$0xa5df1ac7`
- `$0x380b4149` · PendingValue
- `$0x8979eb76` · PendingMessageId
- `$0xc25cfb09` · FenceVehicleSaveDataEntry
- `$0x96e052b0` · PositionKey
- `$0x822551e9` · VehicleSaveKey
- `$0xd2a6db1e` · VehicleModel
- `$0x32b988c0`
- `$0x46223446` · FenceSoldVehicleSaveDataEntry

### Block 52

Script · `$0xe20d2759` · ScriptOutfits

- `$0x45a134ec`
- `$0x49c1a68a`
- `$0x3e226822` · InventoryId
- `$0x91e5dfe8` · ItemCategory
- `$0x063fa3f2` · Item
- `$0x3614fa8b` · SceneCooldownData
- `$0x29162931` · KitHash

### Block 53

Script · `$0x46f14889` · ScriptCharacterPhysique

- `$0x45a134ec`
- `$0x149f1b42`
- `$0xcd1245e5`
- `$0x98a91935`
- `$0x1f03ac22`
- `$0x08afad69`
- `$0xd8540c1f`
- `$0x2c4379f2`
- `$0x6d5fdcac`
- `$0x9e5680ec`
- `$0x381bd0ae`
- `$0xbbacaf36`
- `$0x62d12a89`
- `$0xd3de8c6b`
- `$0x168792d9`
- `$0x119dc4e7`
- `$0x14dec341`
- `$0xec153618`
- `$0x84e05b57`
- `$0xeacdf214`
- `$0xbb2bc1be`
- `$0xc5719128`
- `$0x539625d9`
- `$0xdc34ebfa`
- `$0x1aecf40c`
- `$0x6e3c5198`
- `$0xc3bb1f49`
- `$0x012c0d77`
- `$0x211db048`
- `$0x2c2a78ac`
- `$0x035a46c5`

### Block 54

Script · `$0x39f9d084` · ScriptVehicleTracking

- `$0x45a134ec`
- `$0x0e889caa` · PersonalVehicleSaveData
- `$0x220584c0` · TrunkItems
- `$0xc91de2ed` · ImpoundPosition
- `$0xe4849b47` · ImpoundHeading
- `$0xfc9de891` · SerialNumber
- `$0x19c179a3` · RepairCost
- `$0xa3d2e6fe` · IsImpounded
- `$0x66983bf4` · CanTow
- `$0x464def97` · AmbientVehicleSaveData
- `$0xfb5833a9` · ModelName
- `$0x044dcf59` · SaveKey
- `$0xfd11e25e` · VehicleSpec
- `$0x8d510c64` · OwnerHash
- `$0xe84872f9` · IsLastActive
- `$0xe2508dec`
- `$0x0c928991` · Position
- `$0xe8abc762` · Heading
- `$0xdc7073fc`
- `$0x285cceca` · Mod
- `$0x7babc747` · LastDrivenVehicleSaveData
- `$0x24757f18` · Owner
- `$0x3d57e495`
- `$0x80cbcb44` · AccessState
- `$0x4bdf9597`

### Block 55

Script · `$0x8f773abc` · ScriptArcadeGames

- `$0x45a134ec`
- `$0xbf0d99ef`
- `$0xf00d2580`
- `$0x3379a8a7` · PlayerPosition
- `$0xe07b4d37` · PlayerHeading
- `$0xa3754101`
- `$0x952242d1`
- `$0x04f56d95`
- `$0xa401d8b2` · WorldStateFlags
- `$0x6ebf7b21` · RandomisationSeed
- `$0x820021a8` · RandomisationIteration
- `$0xb934af6a`
- `$0xb42bea57`
- `$0x2d28cfda`
- `$0x80d7f268` · CurrentWeapon
- `$0x43362dbe` · ElapsedTimeMs
- `$0x38949341` · EnemiesKilled
- `$0xd6b0d3fd`
- `$0x232757ed` · IsUnlocked
- `$0xa00382ed` · CurrentAmmo
- `$0xa99c100b` · WeaponType
- `$0x6d50996e`
- `$0x688ae941` · CabinetId
- `$0x18ad8439` · Score
- `$0xdd4657bd`
- `$0xd23696be` · CurrentLevel
- `$0x0ee9fd77`
- `$0xb7a7a159`
- `$0x9cd89bd0` · CurrentRun
- `$0x6b07e995`
- `$0x125d4d6e` · Level1Stats
- `$0x5de5557a` · HighScore
- `$0xe6fa83b3` · Level2Stats
- `$0x257a4d13` · Level3Stats

### Block 56

Script · `$0xd7bab5ff` · ScriptEntityInteraction

- `$0x45a134ec`
- `$0x8bd0696d` · BlockedInteractionSaveData
- `$0xe30a73b2` · Id
- `$0x7b3860a4` · BlockersCount
- `$0x4ffaec8e` · ExhaustedActionSaveData
- `$0x9a4e700a` · InteractionId
- `$0xfbb5b5c9` · ActionName
- `$0xa432f0fd` · LocoResourceContext
- `$0x66434d1d` · Character
- `$0xbed4d535` · TimeLeft
- `$0x5f11b9dd` · IsBlocked
- `$0x047f70c2`

### Block 57

Script · `$0xa59a2a6d` · ScriptAmbientInteraction

- `$0x45a134ec`
- `$0x7019b244` · ExhaustAmbientInteractionSaveData
- `$0xe30a73b2` · Id
- `$0xe010903d` · UnlockedAmbientInteractionSaveData
- `$0x5e202b2a`

### Block 58

Script · `$0xf0e30b1d` · ScriptTutorials

- `$0x45a134ec`
- `$0xf5f9b274` · TutorialEscalationSaveData
- `$0xea9ac82e` · TutorialId
- `$0xff72c0fd` · LevelCompleted
- `$0xf97544d0` · UnlockedTutorialSaveData
- `$0xe30a73b2` · Id
- `$0x1ebcf9c3` · ExhaustedTutorialSaveData

### Block 59

Script · `$0x86572177` · ScriptAmbientObjective

- `$0x45a134ec`
- `$0xf0bdb803`
- `$0xe30a73b2` · Id
- `$0x4b621302` · Flags
- `$0xaf496451`
- `$0xb9f874c4`
- `$0xaf556d70` · AmbientObjectiveSaveData
- `$0xa7840733`
- `$0x53261866` · State
- `$0x94a3467d` · ActiveAmbientObjectiveSaveData
- `$0xbf79dde4` · CompletedTasks

### Block 60

Script · `$0x20c37cf5` · ScriptAppearanceDirector

- `$0x45a134ec`
- `$0xc021de9b` · AppearanceDirectorPlayerSaveData
- `$0x2fe4e8d4`
- `$0x689d1aff` · PlayerManagerFlags
- `$0x6930c493` · CharacterHash
- `$0x2ec73902` · LastActiveSlot
- `$0xb77ca06f` · AppearanceDirectorSlotSaveData
- `$0xac7773e7` · OutfitName
- `$0x477567c0` · IgnoreOnScreen
- `$0x1f53b786` · ReplaceAll
- `$0x5cceffc2` · Slot
- `$0x8eb9f985` · ReadableName
- `$0x2bc9c355`
- `$0xde26ece4` · KitHashType
- `$0x29162931` · KitHash
- `$0x3b715a02` · HashState
- `$0x6d4684c7` · AppearanceDirectorPlayerStolenKitSaveData
- `$0x7bca5051` · StolenItem
- `$0x7bea643b`
- `$0xbf35ad7d`
- `$0xcdb100d4` · AppearanceDirectorMiscSaveData
- `$0x95824389`
- `$0x8e5544e6`

### Block 61

Script · `$0xe9bcf3c7` · ScriptHeist

- `$0x45a134ec`
- `$0x13d56f77` · HeistUnlockEntrySaveData
- `$0x6af8802a` · HeistId
- `$0x7f8ac802` · UnlockId
- `$0xa68c48d1` · ActiveHeistEntrySaveData
- `$0xe30a73b2` · Id
- `$0x0be2a3c2`

### Block 62

Script · `$0x138c815f` · ScriptLaw

- `$0x45a134ec`
- `$0xd24a83ea` · HeatRequestSaveData
- `$0x6098a50e` · Key
- `$0x82d61771` · ThresholdId
- `$0x9e9b78e2`
- `$0xcdcc399f`
- `$0xcb4d2fd6` · GameShapeName
- `$0x67829226`

### Block 63

Script · `$0xec2a7ce9` · ScriptInitialSpawn

- `$0x45a134ec`
- `$0xdee94c27` · InitialSpawnSaveData
- `$0x2118c848` · LastSavePosition
- `$0x72f469e2` · LastPlayerCharacter
- `$0xf9c3b122` · LastWeatherPrev
- `$0x353ff1e9` · LastWeatherNext
- `$0xebc4f380` · LastWeatherInterp
- `$0x98775f68` · LastTimeOfDay
- `$0x6bc7b5af`
- `$0xebeb1c7f` · RealWorldTimeStamp
- `$0x45cc2db9` · CarriableEntrySaveData
- `$0x9cfd2285` · PropModelHash
- `$0x1267ce16` · AttachmentSlotHash

### Block 64

Script · `$0xf74954e3` · ScriptPlayerCharacterSchedule

- `$0x45a134ec`
- `$0xbffc3ef4` · CharacterActiveScheduleSaveData
- `$0x66434d1d` · Character
- `$0x65b74cd1` · ActiveSchedule
- `$0x3be0822a`
- `$0x19d01917`
- `$0x0520b143`

### Block 65

Script · `$0x5299e475` · ScriptGameCompletion

- `$0x45a134ec`
- `$0x7ed0c5af`
- `$0xea0ddfb4`
- `$0x56a4ee91` · CompletionType

### Block 66

Script · `$0xa9bfefa7`

- `$0x45a134ec`
- `$0xc6ebeaca`

### Block 67

Script · `$0xe83610aa` · ScriptMissionChallenges

- `$0x45a134ec`
- `$0xe144315d` · MissionChallengeCheckpointData
- `$0x030bc589` · challengeStatus
- `$0x6c8b3c92` · challengesToSucceed
- `$0xf6f9434e` · challengesToFail
- `$0xf349299a` · ChallengeIds

### Block 68

Script · `$0xc99f0815`

- `$0x45a134ec`
- `$0xd1537274`
- `$0xaa203bc7` · SourceContent
- `$0x3e00c071` · TargetContent

### Block 69

Script · `$0x82d20a80` · ScriptCachedTimer

- `$0x45a134ec`
- `$0xfe1d55ef` · TimerSaveData
- `$0x23ec31ff` · HashId
- `$0x928c3ffd` · Progress

### Block 70

Script · `$0xe239d1ec` · ScriptUGCPhotos

- `$0x45a134ec`
- `$0x0859d77f` · UGCPhotoSaveData
- `$0x4ba9e260` · TextureHash
- `$0xa74d95ff` · PhotoId

### Block 71

Script · `$0x4d0260c2` · ScriptPartnerSwitcher

- `$0x45a134ec`
- `$0x7e4bfe90`
- `$0xe30a73b2` · Id

### Block 72

Script · `$0x822c98af` · ScriptPartnerFencing

- `$0x45a134ec`
- `$0xa84126b5` · PartnerFencingSaveData
- `$0x15e214f3` · CurrentPosition
- `$0x1ad7f96e`
- `$0xb94c20f3` · timeRemaining
- `$0x60ffa18f` · pvSerial
- `$0xe80a5274`

### Block 73

Script · `$0x930cf081` · ScriptTemperament

- `$0x45a134ec`
- `$0xe333f7bf` · TemperamentRelationshipSaveData
- `$0x760c3cab`
- `$0xb53124cc`
- `$0xd8d6e359`
- `$0x51a26499`
- `$0x56319ff1`
- `$0x3ee7a140`
- `$0x8dfb2ce6`
- `$0xf9c436a3`
- `$0xb0c6c66b`
- `$0x31f7f225`
- `$0x81748052`
- `$0xb4761ce7`
- `$0x8d55608e`
- `$0x113866e5`

### Block 74

Script · `$0x4bd07eca` · ScriptVehicleSummoner

- `$0x45a134ec`
- `$0x50f0ae80`
- `$0xdd64930e` · PremiumPurchaseTimestamp
- `$0xda133a4c` · PremiumCurrentDayTimestamp
- `$0xcd9ef893` · PremiumCurrentDayUses

### Block 75

Script · `$0xf7b54200` · ScriptMediaDisplay

- `$0x45a134ec`
- `$0xf717d168` · MediaDisplaySaveData
- `$0x2f0fb0ec` · EntityIndex
- `$0xb551b4f5` · Channel
- `$0xdab2b616` · IsPowerOn
- `$0xa8b499c2` · Volume

### Block 76

Script · `$0x8aea0b6b` · ScriptSportsActivities

- `$0x45a134ec`
- `$0x07b07d11` · UnlockedActivityTypeEntrySaveData
- `$0xe30a73b2` · Id

### Block 77

Script · `$0xded7dcd6` · ScriptTimeOfDayCheckpoint

- `$0x45a134ec`
- `$0x8926653a` · TimeOfDayCheckpointData
- `$0x748cbd07` · Hours
- `$0x2bc7b3b3` · Minutes

### Block 78

Script · `$0x56115c7a` · ScriptChitChat

- `$0x45a134ec`
- `$0x7d4dec28` · PlayedChitChatSaveDataEntry
- `$0x7549e46a` · ChatId
- `$0xa1d9c8d8`
- `$0x7c06ae02` · Engagement
- `$0xbbf26bff`
- `$0xe30a73b2` · Id

### Block 79

Script · `$0x1f85d07f` · ScriptItemEffect

- `$0x45a134ec`
- `$0xaf2dd1c2` · ItemEffectSaveData

### Block 80

Script · `$0x658093ff` · ScriptPodcastEpisode

- `$0x45a134ec`
- `$0x9a9d09df` · PodcastEpisodeSaveData
- `$0x39bbe5fc` · PodcastId
- `$0x5e7c8566` · EpisodeId
- `$0x9c73280e` · FinishedListening
- `$0xe93eb781` · ElapsedSeconds
- `$0x573fa704` · ProgressElapsedSeconds
- `$0xc4376d2a` · DurationSeconds
- `$0xb317dde4` · WasLastPlayedEpisode
- `$0xbaec6a90` · WasLastPlayedPodcast

### Block 81

Script · `$0x1ed95b5e` · ScriptRadioFlow

- `$0x45a134ec`
- `$0x9628c93b` · UnlockedRadioStationSaveData
- `$0x3a1b32bb` · StationId
- `$0xbc15b440` · UnlockedRadioTrackListSaveData
- `$0x30712217` · TrackId
- `$0xfc48fc80` · Unlocked
