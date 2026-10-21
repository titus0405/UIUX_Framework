# Mobile JKN Persona — Flutter Architecture Blueprint

**Version:** 1.0  
**Target:** Flutter/Dart  
**Architecture:** Clean Architecture + Feature-first + Design System + Server-driven Persona Config

## 1. Architecture

```text
┌─────────────────────────────────────────────────────┐
│                Flutter Mobile Application           │
├─────────────────────────────────────────────────────┤
│ Presentation                                        │
│  Screens / Widgets / Riverpod Providers             │
├─────────────────────────────────────────────────────┤
│ Domain                                              │
│  Entities / Use Cases / Repository Contracts        │
├─────────────────────────────────────────────────────┤
│ Data                                                │
│  DTO / Remote DS / Local DS / Repository Impl       │
├─────────────────────────────────────────────────────┤
│ Core                                                │
│  Security / Networking / Routing / Telemetry / Error│
├─────────────────────────────────────────────────────┤
│ Design System                                       │
│  Tokens / Themes / Components / Accessibility       │
└───────────────────────┬─────────────────────────────┘
                        │ HTTPS
                        ▼
                 API Gateway / BFF
                        │
          ┌─────────────┼──────────────┐
          ▼             ▼              ▼
   JKN Services   Persona Config   Analytics/Telemetry
```

## 2. Folder Structure

```text
lib/
├── app/
│   ├── app.dart
│   ├── router.dart
│   ├── bootstrap.dart
│   └── di.dart
├── core/
│   ├── config/
│   ├── error/
│   ├── network/
│   ├── security/
│   ├── storage/
│   ├── telemetry/
│   └── routing/
├── design_system/
│   ├── tokens/
│   ├── themes/
│   └── components/
├── features/
│   ├── auth/
│   ├── persona/
│   ├── home/
│   ├── membership/
│   ├── services/
│   ├── facility/
│   ├── queue/
│   ├── history/
│   ├── family/
│   ├── notifications/
│   ├── profile/
│   └── accessibility/
├── shared/
│   ├── widgets/
│   └── utils/
└── main.dart
```

## 3. Feature Template

```text
features/queue/
├── data/
│   ├── datasources/
│   ├── dto/
│   └── repositories/
├── domain/
│   ├── entities/
│   ├── repositories/
│   └── usecases/
└── presentation/
    ├── screens/
    ├── widgets/
    └── providers/
```

## 4. Persona Module

```text
features/persona/
├── data/
│   ├── datasources/
│   │   ├── persona_remote_data_source.dart
│   │   └── persona_local_data_source.dart
│   ├── dto/
│   │   └── persona_config_dto.dart
│   └── repositories/
│       └── persona_repository_impl.dart
├── domain/
│   ├── entities/
│   │   ├── persona_context.dart
│   │   └── accessibility_context.dart
│   ├── repositories/
│   │   └── persona_repository.dart
│   └── usecases/
│       └── resolve_persona.dart
└── presentation/
    ├── providers/
    │   └── persona_provider.dart
    └── screens/
        └── persona_settings_screen.dart
```

## 5. Key Contracts

```dart
abstract interface class PersonaRepository {
  Future<PersonaConfig?> getRemoteConfig();
  Future<PersonaConfig?> getCachedConfig();
  Future<void> saveConfig(PersonaConfig config);
  Future<UserPreference> getPreferences();
  Future<void> savePreferences(UserPreference preference);
}
```

## 6. Resolver

```dart
class ResolvePersona {
  final PersonaRepository repository;

  const ResolvePersona(this.repository);

  Future<PersonaContext> call() async {
    final preferences = await repository.getPreferences();
    final cached = await repository.getCachedConfig();

    PersonaConfig? remote;
    try {
      remote = await repository.getRemoteConfig();
    } catch (_) {
      remote = null;
    }

    final config = remote ?? cached ?? PersonaConfig.defaultConfig();
    return PersonaContextResolver().resolve(config, preferences);
  }
}
```

## 7. Design System Components

Core components:

```text
JKNButton
JKNCard
JKNStatusBadge
JKNAppBar
JKNBottomNavigation
JKNMembershipCard
JKNQueueCard
JKNFamilySwitcher
JKNSearchField
JKNLoadingState
JKNEmptyState
JKNErrorState
JKNConfirmationDialog
```

All components consume design tokens and accessibility context.

## 8. Dependencies

Recommended candidates; final versions should follow the organization's approved dependency policy:

```yaml
flutter_riverpod:
dio:
go_router:
freezed_annotation:
json_annotation:
flutter_secure_storage:
local_auth:
connectivity_plus:
intl:
```

## 9. Implementation Sequence

1. Bootstrap Flutter project.
2. Extract/adapt useful UI patterns from `Medical-App-UI`.
3. Create design tokens.
4. Build reusable components.
5. Implement accessibility theme.
6. Implement persona domain model.
7. Implement local preference + fallback config.
8. Implement remote persona config contract.
9. Build Home variants.
10. Build service/queue/facility journeys.
11. Implement recovery states.
12. Add telemetry.
13. Add security hardening.
14. Run usability and accessibility test.

## 10. Important Engineering Rules

- Tidak ada secret di client.
- Tidak ada eligibility logic di persona module.
- Tidak ada raw NIK/NOKA di UX telemetry.
- Remote config harus schema-validated dan versioned.
- Remote config harus punya expiry/fallback.
- Semua critical transaction punya pending/reconciliation state.
- UI tidak boleh mengakses HTTP client secara langsung; gunakan repository/use case.
- Design system adalah single source of truth komponen UI.
