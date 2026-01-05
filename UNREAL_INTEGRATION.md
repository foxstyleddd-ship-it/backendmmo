# Intégration Unreal Engine 5.7

Guide complet pour intégrer le backend MMORPG avec Unreal Engine 5.7.

## Configuration du Projet Unreal

### 1. Activer les Plugins

Dans l'éditeur Unreal :
1. Edit → Plugins
2. Recherchez et activez :
   - `HTTP`
   - `Json`
   - `JsonUtilities`

### 2. Ajouter les Modules au Build

Dans votre fichier `YourProject.Build.cs` :

```csharp
PublicDependencyModuleNames.AddRange(new string[] {
    "Core",
    "CoreUObject",
    "Engine",
    "InputCore",
    "Http",
    "Json",
    "JsonUtilities"
});
```

## Classes C++ pour l'API

### GameAPI.h

```cpp
#pragma once

#include "CoreMinimal.h"
#include "Http.h"
#include "Json.h"
#include "GameAPI.generated.h"

DECLARE_DYNAMIC_DELEGATE_OneParam(FOnLoginSuccess, const FString&, Token);
DECLARE_DYNAMIC_DELEGATE(FOnLoginFailed);

UCLASS()
class YOURGAME_API UGameAPI : public UObject
{
    GENERATED_BODY()

public:
    UGameAPI();

    // Configuration
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "API")
    FString APIBaseURL = "http://localhost:3000";

    // Authentication
    UFUNCTION(BlueprintCallable, Category = "API|Auth")
    void Login(const FString& Username, const FString& Password, FOnLoginSuccess OnSuccess, FOnLoginFailed OnFailed);

    UFUNCTION(BlueprintCallable, Category = "API|Auth")
    void Register(const FString& Username, const FString& Email, const FString& Password);

    // Characters
    UFUNCTION(BlueprintCallable, Category = "API|Characters")
    void GetCharacters(const FString& UserId);

    UFUNCTION(BlueprintCallable, Category = "API|Characters")
    void UpdateCharacterPosition(const FString& CharacterId, FVector Position, const FString& MapName);

    // Inventory
    UFUNCTION(BlueprintCallable, Category = "API|Inventory")
    void GetInventory(const FString& CharacterId);

    UFUNCTION(BlueprintCallable, Category = "API|Inventory")
    void AddItemToInventory(const FString& CharacterId, const FString& ItemId, int32 Quantity);

private:
    FString AuthToken;

    void OnLoginResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful);
    void OnUpdatePositionResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful);

    TSharedRef<IHttpRequest> CreateRequest(const FString& Endpoint, const FString& Verb);
};
```

### GameAPI.cpp

```cpp
#include "GameAPI.h"
#include "HttpModule.h"
#include "JsonUtilities.h"

UGameAPI::UGameAPI()
{
}

TSharedRef<IHttpRequest> UGameAPI::CreateRequest(const FString& Endpoint, const FString& Verb)
{
    TSharedRef<IHttpRequest> Request = FHttpModule::Get().CreateRequest();
    Request->SetURL(APIBaseURL + Endpoint);
    Request->SetVerb(Verb);
    Request->SetHeader("Content-Type", "application/json");

    if (!AuthToken.IsEmpty())
    {
        Request->SetHeader("Authorization", "Bearer " + AuthToken);
    }

    return Request;
}

void UGameAPI::Login(const FString& Username, const FString& Password, FOnLoginSuccess OnSuccess, FOnLoginFailed OnFailed)
{
    TSharedRef<IHttpRequest> Request = CreateRequest("/auth/login", "POST");

    // Create JSON body
    TSharedPtr<FJsonObject> JsonObject = MakeShareable(new FJsonObject);
    JsonObject->SetStringField("username", Username);
    JsonObject->SetStringField("password", Password);

    FString JsonString;
    TSharedRef<TJsonWriter<>> Writer = TJsonWriterFactory<>::Create(&JsonString);
    FJsonSerializer::Serialize(JsonObject.ToSharedRef(), Writer);

    Request->SetContentAsString(JsonString);
    Request->OnProcessRequestComplete().BindUObject(this, &UGameAPI::OnLoginResponse);
    Request->ProcessRequest();
}

void UGameAPI::OnLoginResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful)
{
    if (bWasSuccessful && Response.IsValid())
    {
        TSharedPtr<FJsonObject> JsonObject;
        TSharedRef<TJsonReader<>> Reader = TJsonReaderFactory<>::Create(Response->GetContentAsString());

        if (FJsonSerializer::Deserialize(Reader, JsonObject))
        {
            AuthToken = JsonObject->GetStringField("access_token");
            UE_LOG(LogTemp, Log, TEXT("Login successful! Token: %s"), *AuthToken);

            // Vous pouvez broadcast un event ici
        }
    }
    else
    {
        UE_LOG(LogTemp, Error, TEXT("Login failed!"));
    }
}

void UGameAPI::UpdateCharacterPosition(const FString& CharacterId, FVector Position, const FString& MapName)
{
    TSharedRef<IHttpRequest> Request = CreateRequest(
        FString::Printf(TEXT("/characters/%s/position"), *CharacterId),
        "PATCH"
    );

    TSharedPtr<FJsonObject> JsonObject = MakeShareable(new FJsonObject);
    JsonObject->SetNumberField("x", Position.X);
    JsonObject->SetNumberField("y", Position.Y);
    JsonObject->SetNumberField("z", Position.Z);
    JsonObject->SetStringField("map", MapName);

    FString JsonString;
    TSharedRef<TJsonWriter<>> Writer = TJsonWriterFactory<>::Create(&JsonString);
    FJsonSerializer::Serialize(JsonObject.ToSharedRef(), Writer);

    Request->SetContentAsString(JsonString);
    Request->OnProcessRequestComplete().BindUObject(this, &UGameAPI::OnUpdatePositionResponse);
    Request->ProcessRequest();
}

void UGameAPI::OnUpdatePositionResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful)
{
    if (bWasSuccessful)
    {
        UE_LOG(LogTemp, Log, TEXT("Position updated successfully"));
    }
}
```

## Utilisation en Blueprint

### 1. Créer un Blueprint basé sur GameAPI

1. Content Browser → Right Click → Blueprint Class
2. Choisir `GameAPI` comme parent class
3. Nommer : `BP_GameAPI`

### 2. Login depuis un Widget Blueprint

```
Event Construct
  → Create Object (Class: BP_GameAPI)
  → Set API Base URL = "http://localhost:3000"
  → Promote to Variable "GameAPI"

On Login Button Clicked
  → GameAPI → Login
    Username: UsernameTextBox.Text
    Password: PasswordTextBox.Text
    On Success: Handle Login Success
    On Failed: Handle Login Failed
```

### 3. Sauvegarder la Position du Joueur

```cpp
// Dans votre Character Blueprint

Event Tick
  → Delay (5.0 seconds) // Update position every 5 seconds
  → GameAPI → Update Character Position
    Character ID: SavedCharacterID
    Position: Get Actor Location
    Map Name: Current Level Name
```

## Structures de Données Unreal

### Character Struct

```cpp
USTRUCT(BlueprintType)
struct FCharacterData
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadWrite)
    FString Id;

    UPROPERTY(BlueprintReadWrite)
    FString Name;

    UPROPERTY(BlueprintReadWrite)
    int32 Level;

    UPROPERTY(BlueprintReadWrite)
    FString Class;

    UPROPERTY(BlueprintReadWrite)
    int32 Health;

    UPROPERTY(BlueprintReadWrite)
    int32 MaxHealth;

    UPROPERTY(BlueprintReadWrite)
    int32 Mana;

    UPROPERTY(BlueprintReadWrite)
    int32 MaxMana;

    UPROPERTY(BlueprintReadWrite)
    int32 Gold;
};
```

### Item Struct

```cpp
USTRUCT(BlueprintType)
struct FItemData
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadWrite)
    FString ItemId;

    UPROPERTY(BlueprintReadWrite)
    FString Name;

    UPROPERTY(BlueprintReadWrite)
    FString Description;

    UPROPERTY(BlueprintReadWrite)
    FString Type;

    UPROPERTY(BlueprintReadWrite)
    FString Rarity;

    UPROPERTY(BlueprintReadWrite)
    int32 Quantity;
};
```

## Exemples d'Utilisation

### Sync Player Position Automatiquement

```cpp
// PlayerCharacter.h
UCLASS()
class APlayerCharacter : public ACharacter
{
    GENERATED_BODY()

    UPROPERTY()
    UGameAPI* GameAPI;

    FTimerHandle PositionSyncTimer;

    void SyncPosition();

public:
    virtual void BeginPlay() override;
};

// PlayerCharacter.cpp
void APlayerCharacter::BeginPlay()
{
    Super::BeginPlay();

    GameAPI = NewObject<UGameAPI>(this);

    // Sync position every 5 seconds
    GetWorld()->GetTimerManager().SetTimer(
        PositionSyncTimer,
        this,
        &APlayerCharacter::SyncPosition,
        5.0f,
        true
    );
}

void APlayerCharacter::SyncPosition()
{
    if (GameAPI)
    {
        FVector Location = GetActorLocation();
        FString MapName = GetWorld()->GetMapName();
        GameAPI->UpdateCharacterPosition(CharacterId, Location, MapName);
    }
}
```

### Charger l'Inventaire au Démarrage

```cpp
void APlayerCharacter::LoadInventory()
{
    if (GameAPI)
    {
        GameAPI->GetInventory(CharacterId);
    }
}
```

## Configuration Réseau

### Développement Local

Dans vos settings Unreal :
```
API URL: http://localhost:3000
```

### Production

```
API URL: https://your-production-api.com
```

## Sécurité

1. **Ne jamais** commit les tokens dans le code
2. Utilisez les **Encrypted Config Files** d'Unreal pour les secrets
3. Implémentez un **Token Refresh** pour les sessions longues
4. Validez **toutes les réponses** du serveur avant utilisation

## Performance

### Optimisations

1. **Batching** : Grouper les requêtes quand possible
2. **Caching** : Mettre en cache les données statiques (items, templates)
3. **Async Requests** : Toujours utiliser les requêtes asynchrones
4. **Rate Limiting** : Ne pas spammer l'API (max 1 req/sec pour position)

## Debugging

### Activer les Logs HTTP

Dans `DefaultEngine.ini` :

```ini
[Core.Log]
LogHttp=Verbose
LogJson=Verbose
```

### Console Commands

```cpp
// Dans votre GameMode
UFUNCTION(Exec)
void TestAPILogin()
{
    if (GameAPI)
    {
        GameAPI->Login("testplayer", "player123");
    }
}
```

Ensuite dans Unreal : `~` (console) → `TestAPILogin`

## Troubleshooting

### CORS Errors

Le backend est déjà configuré pour CORS. Si vous avez des erreurs :

1. Vérifiez que le backend tourne
2. Vérifiez l'URL de l'API
3. En production, mettez à jour les CORS origins dans `main.ts`

### Connection Timeout

Augmentez le timeout des requêtes :

```cpp
Request->SetTimeout(30.0f); // 30 seconds
```

### JSON Parse Errors

Activez les logs et vérifiez le format de réponse :

```cpp
UE_LOG(LogTemp, Log, TEXT("Response: %s"), *Response->GetContentAsString());
```
