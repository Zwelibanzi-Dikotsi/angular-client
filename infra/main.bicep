targetScope = 'subscription'

@minLength(1)
@maxLength(64)
@description('Name of the environment that can be used as part of naming resource convention')
param environmentName string

@minLength(1)
@description('Primary location for all resources')
param location string

@description('Name of the resource group')
param resourceGroupName string = 'rg-${environmentName}'

// Generate a unique token for resource naming
var resourceToken = uniqueString(subscription().id, location, environmentName)
var resourcePrefix = 'wms'

// Create resource group
resource rg 'Microsoft.Resources/resourceGroups@2021-04-01' = {
  name: resourceGroupName
  location: location
  tags: {
    'azd-env-name': environmentName
  }
}

// Deploy resources within the resource group
module resources 'main-resources.bicep' = {
  name: 'resources'
  scope: rg
  params: {
    environmentName: environmentName
    location: location
    resourceToken: resourceToken
    resourcePrefix: resourcePrefix
  }
}

// Outputs
output RESOURCE_GROUP_ID string = rg.id
output AZURE_LOCATION string = location
output AZURE_STATICWEBAPP_NAME string = resources.outputs.AZURE_STATICWEBAPP_NAME
output AZURE_STATICWEBAPP_URL string = resources.outputs.AZURE_STATICWEBAPP_URL
output AZURE_STATICWEBAPP_API_KEY string = resources.outputs.AZURE_STATICWEBAPP_API_KEY
