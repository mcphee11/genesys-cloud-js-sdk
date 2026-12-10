# genesys-cloud-js-sdk

JavaScript native Genesys Cloud SDK build built in GO for the client side NO DEPENDENCIES.

This is NOT an official Genesys Cloud SDK, but a SDK built by myself to allow for a JS standard lib only version of the Genesys Cloud SDK. This also is broken up into multiple packages to allow for a more modular approach to using the SDK allowing for a smaller footprint in your code base.

This SDK supports all the endpoints of the Genesys Cloud API that are in the swagger file. 

Genesys Cloud Swagger file can be found: [swagger](https://api.mypurecloud.com/api/v2/docs/swagger)

## Latest Build:
[![Genesys Cloud JS SDK Build](https://github.com/mcphee11/genesys-cloud-js-sdk/actions/workflows/genesys-cloud-js-sdk-ci.yml/badge.svg)](https://github.com/mcphee11/genesys-cloud-js-sdk/actions/workflows/genesys-cloud-js-sdk-ci.yml)
[![Latest Release](https://img.shields.io/github/v/release/mcphee11/genesys-cloud-js-sdk)](https://github.com/mcphee11/genesys-cloud-js-sdk/releases)

## SDK Features:

The below features are baked into the SDK and you don't need to worry about implementing your own versions of these features.

- Rate Limit handling (429 retry after x)
- Automatic token refresh
- Automatic MaxRetries (default 4)
- Additional `AllPages` Function to allow the SDK to do paging and return a concat response entity

In my testing the below results are from my linux machine serving the min.js files to the browser:
Genesys Cloud Official Platform SDK: 
`v261.0.0 - Size 1,739KB - 1 file`

My Genesys Cloud SDK:
`v0.1.0 - Size 'client.min.js': 11.1KB, 'users.min.js': 42.8KB - file for each group`

While the Official SDK loads well i more often then not only need a few items so individual files makes it much smaller but more so support for OOTB 429 handling and 'AllPages' additional support makes it easier to use.

## Installing:

To use this SDK in a direct .js file:

```
import { GenesysPKCEClient } from 'https://mcphee11.github.io/genesys-cloud-js-sdk/v0.1.0/min/client.min.js'
// or latest:
import { GenesysPKCEClient } from 'https://mcphee11.github.io/genesys-cloud-js-sdk/latest/min/client.min.js'
```

To use this SDK in a HTML file:
```
const {GenesysPKCEClient} = await import('https://mcphee11.github.io/genesys-cloud-js-sdk/v0.1.0/min/client.min.js')
// or latest
const {GenesysPKCEClient} = await import('https://mcphee11.github.io/genesys-cloud-js-sdk/latest/min/client.min.js')
```

## Usage:

### NOTE:
I'm using `loginPopup` as normally I am embedded code inside an iFrame inside the full Genesys Cloud agent webui.

Here is a basic example of how to use this SDK in a direct js file:

```
import { GenesysPKCEClient } from 'https://mcphee11.github.io/genesys-cloud-js-sdk/latest/min/client.min.js'
import { getUsers } from 'https://mcphee11.github.io/genesys-cloud-js-sdk/latest/min/users.min.js'

const c = new GenesysPKCEClient({
  region: 'YOUR_REGION',            // eg mypurecloud.com.au
  clientId: 'CLIENT_ID',            // PKCE OAuth clientId
  redirectUri: 'YOUR_REDIRECT_URL', // Needs to be set in your OAuth
  storageType: 'local',             // 'local' (default), 'session', or 'memory'
});
// Only pop login when no valid cached token is present
if (!c.hasValidSession()) {
  await c.loginPopup({ redirectUri: 'YOUR_REDIRECT_URL' })
}

const me = await getUsers(c)
console.log(me)

```

Here is a basic example of how to use this SDK in a flat HTML file:
```
<script type="module">
  'use strict'
  const {GenesysPKCEClient} = await import('https://mcphee11.github.io/genesys-cloud-js-sdk/latest/min/client.min.js')
  const {getUsers} = await import('https://mcphee11.github.io/genesys-cloud-js-sdk/latest/min/users.min.js')

  const c = new GenesysPKCEClient({
    region: 'YOUR_REGION',            // eg mypurecloud.com.au
    clientId: 'CLIENT_ID',            // PKCE OAuth clientId
    redirectUri: 'YOUR_REDIRECT_URL', // Needs to be set in your OAuth
    storageType: 'local', // 'local' (default), 'session', or 'memory'
  });

  // Only pop login when no valid cached token is present
  if (!c.hasValidSession()) {
    await c.loginPopup({ redirectUri: 'YOUR_REDIRECT_URL' })
  }

  const me = await getUsers(c)
  console.log(me)
</script>
```

### NOTE:
As this is designed as a client side SDK for embedding inside Genesys Cloud personally I like to set and GET the login deatils from URL parameters I have put an example below that can be used in both js and HTML use cases and allows them to be dynamic.

```
let url = new URL(document.location.href)
let gc_region = url.searchParams.get('gc_region')
let gc_clientId = url.searchParams.get('gc_clientId')
let gc_redirectUrl = url.searchParams.get('gc_redirectUrl')

//Getting and setting the GC details from dynamic URL and session storage
gc_region ? sessionStorage.setItem('gc_region', gc_region) : gc_region = sessionStorage.getItem('gc_region')
gc_clientId ? sessionStorage.setItem('gc_clientId', gc_clientId) : gc_clientId = sessionStorage.getItem('gc_clientId')
gc_redirectUrl ? sessionStorage.setItem('gc_redirectUrl', gc_redirectUrl) : gc_redirectUrl = sessionStorage.getItem('gc_redirectUrl')

```

### LSP Support:

I have built out and included the `*.min.d.ts` files for each `.min.js` file in the same path. So if like me you like full LSP support when developing you can download the min.js and min.d.ts files and reference them locally for full LSP IDE support even though your building a client side only app and not using NodeJS.

![](/images/lsp.png?raw=true)

This then also gives you the ability to host the files yourself if you like or even include the js code directly if you prefer.

### Paging:

If like me you deal with endpoints where you have to handle a LOT of paging yourself and concat responses. I have made this easier with additional `AllPages` functions on endpoints that have paging, this returns all the page results into the one response object.

For example with the above if there were multiple pages of users you would need to call each page. Instead all you need to do is update the `GetUsers` function to the below and add the `GetUsersAllPages` to the users import:

```
const resp = await GetUsersAllPages(c)
```

This will then have ALL users in `resp` based on the default `State` etc of the endpoint your calling. This simple changes then handles all the paging requirements in the background.


## Building it yourself locally:

To build this file you can run (note: you will need to download the swagger file yourself and put it in the root dir with the below name):

```
set -euo pipefail

go run ./cmd/gen -spec swagger.json
go test ./...
```

To test this SDK I have created a `mockserver.go` test utility as well as test files for each endpoint to run all tests you can run:

```
go test ./...
```
