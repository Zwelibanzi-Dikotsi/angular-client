@echo off
echo Deploying Angular app to Azure App Service...

REM Clean the dist folder
echo Cleaning previous build...
if exist "dist" (
    rmdir /s /q "dist"
    echo Previous dist folder deleted.
)

REM Build the Angular application for production
echo Building Angular application for production...
call ng build --configuration production

REM Create web.config file for Angular routing support
echo Creating web.config for Azure App Service...
if not exist "dist\Warehouse-Management-System\browser" (
    echo Error: Build failed - browser folder not found!
    pause
    exit /b 1
)

REM Create web.config using a more reliable method
(
echo ^<?xml version="1.0" encoding="UTF-8"?^>
echo ^<configuration^>
echo   ^<system.webServer^>
echo     ^<rewrite^>
echo       ^<rules^>
echo         ^<rule name="Angular Routes" stopProcessing="true"^>
echo           ^<match url=".*" /^>
echo           ^<conditions logicalGrouping="MatchAll"^>
echo             ^<add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" /^>
echo             ^<add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" /^>
echo           ^</conditions^>
echo           ^<action type="Rewrite" url="/index.html" /^>
echo         ^</rule^>
echo       ^</rules^>
echo     ^</rewrite^>
echo     ^<staticContent^>
echo       ^<mimeMap fileExtension=".woff" mimeType="application/font-woff" /^>
echo       ^<mimeMap fileExtension=".woff2" mimeType="application/font-woff2" /^>
echo       ^<mimeMap fileExtension=".json" mimeType="application/json" /^>
echo     ^</staticContent^>
echo     ^<httpErrors errorMode="Custom" defaultResponseMode="ExecuteURL"^>
echo       ^<remove statusCode="404" subStatusCode="-1" /^>
echo       ^<error statusCode="404" path="/index.html" responseMode="ExecuteURL" /^>
echo     ^</httpErrors^>
echo     ^<defaultDocument^>
echo       ^<files^>
echo         ^<clear /^>
echo         ^<add value="index.html" /^>
echo       ^</files^>
echo     ^</defaultDocument^>
echo   ^</system.webServer^>
echo ^</configuration^>
) > "dist\Warehouse-Management-System\browser\web.config"

echo web.config file created successfully!

echo.
echo ==========================================
echo BUILD COMPLETE!
echo ==========================================
echo.
echo Files ready for deployment from: dist\Warehouse-Management-System\browser\
echo.
echo Next steps:
echo 1. Deploy the contents of 'dist\Warehouse-Management-System\browser' folder to Azure App Service
echo 2. Make sure to deploy to the wwwroot directory of your App Service
echo 3. The web.config file has been automatically added for proper Angular routing support
echo.
echo ==========================================
