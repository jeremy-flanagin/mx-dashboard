### Client-Server Architecture Reflection
The project consists of three components:
<ol>
    <li>The plugin (for a Minecraft, a game, server)</li>
    <li>A database</li>
    <li>The dashboard</li>
</ol>
Ideally the components are all run on separate servers but the database may optionally be located on either server. The plugin and the dashboard do not directly communicate with each-other but instead pass along information by using the database.

The plugin communicates with the database through a WebSocket created on-demand and uses the Java SQL library to handle queries.

The dashboard acts as a frontend and a backend since it is running on NextJS. It uses the PostreSQL plugin to communicate with the database.

I don’t quite understand what the swapping out question means, but I will answer to the best of my ability. I believe that with the dashboard acting as NextJS, it means that if you ran its server functions on the browser, the outcome would result in the same thing. So I believe that means nothing needs to change, in its current state.
Alternatively, there is no swapping. If there is no database then the dashboard would not function at all. I don’t see this as a design flaw since the dashboard’s purpose is to display database data.

I’d say that maybe the StatisticsTable I made is too tightly coupled between the server and client (browser), and that with more effort it could be split apart.
## Service Decomposition
For communications, I made two different ‘layers’ for the plugin, a service and a repository layer. The service is used for very specific operations and is used by the ‘outside layer’ and is used to perform actions in the repository and process returned data. Then, the repository layer is used as a connection to the database, each unique repository is made for each SQL Table that needs to be changed. I decided to go with this because anything more didn’t seem feasible and having only one layer felt too barren. The ‘outside layer’ in this case is everything inside the working plugin that does not communicate externally.
For the dashboard, most operations that required flexibility with data were put into an API folder/module, and then seperated even further. In this case, the structure is similar to the plugin in that there is a service in the API that then talks to another service in a deeper folder who then does communications.





In this case it goes like:
```
/api/
|- inner_talker
|- /inner/
   |- outside_talker
```

With the inner_talker being used by the dashboard and the outside_talker communicating outside the app and only talks to the inner_talker.
I suppose, if a module could be different, that the outside_talker and inner_talker could be combined. Since as of right now, the information being returned is the same, and most validation was already handled externally.

If decomposition was performed, primarily on the database, the entire structure would be reformatted to be something like this:
```
 /src/
 |-/plugin/
 |-/logic/
 |-/service/
 |-/repository/
```
In addition, the parts with the player would probably be separated too.
## State Management: Stateful vs. Stateless API Design
The primary function of the webpage, the dashboard, is stateless. It knows what information to render, in this case what player’s stats to look at, through the player id given as a route. That id is then used with everything that needs it and only changes if the route itself is changed, ie the webpage changes.

 The page itself is not stateless for the client, but it is for the server. This is due to some interactivity that was introduced to allow for more data to be seen, primarily with the violations stat. Because I wanted to allow for the player to see the amount of violations in X period if time, it required me to implement a stateful component into the client-side which then recommunicates with the server to fetch the information that fits the criteria and redisplays it. This required a bit more work since now I have to implement checks to make sure the client did not put invalid information in and broke the system.
## REST API & Resource Design
These primary resources that would be interacted with when you visit the web page.

    • /player/
    • /player/[uuid]
It fits the purpose, in that you are seeing a player, and then the uuid of that player.
In this case, the \[uuid] can be any valid uuid, which then delivers a semi-dynamic page.
In this case it is a single GET protocol.
This fits fine with the current needs of the system since it allows the users to visit the page and nothing else (since nothing else needs to be done).
The player router name departure from the REST naming convention, and it was written this way since it fit the same non-plural structure of the database it primarily works off of.

## HTTP Methods, CRUD & Response Design
All READ operations used perform a GET request towards the database.
The single CREATE option performs a POST request when creating a user session.

Primarily, the way a request fails is if the method used to talk to the database throws an error (after a http failure). Anything else is considered a ‘success’ barring some value checks.

Right now, if a user goes to a player route that contains a uuid not in the database, the page sent becomes a ‘an error has occurred’. Any others that fail then cause a fallback value to be used on the page instead. Ex: a name was needed but the GET failed, it becomes user_not_found.


## API Specification & Documentation
The API is loosely documented in the plugin, bar to the fact that the main concern at the time was of getting the system to work. Additionally, the dashboard was made while learning the language, and I don’t exactly write documentation on languages I don’t understand.

## Synchronous vs. Asynchronous API Design
There only primary synchronous endpoint is the root endpoint, and that is because there is little to no logic aside from formatting.
The primary asynchronous endpoint is the uuid/player router, it is asynchronous because it contacts the api layer to request information about the uuid. This is to allow for the page to load with a skeleton so that the user doesn’t see a blank white screen while the api waits for the databases response to return.

If the synchronicity was reversed, then the page would not flow smoothly, there would be breaks and it would seem like the page wasn’t loading at all.

The feature that would force some endpoints to be asynchronous would be NextJS itself in addition to the PostgreSQL plugin. The endpoint has to be async in order to access search/route parameters in addition to the PostgreSQL plugin methods being asynchronous.

## API Testing & Conformance
There are no tests. By and large by the fact that I did not have the knowledge and did not have the time to make NextJS tests.
Similar reason for the plugin, but time instead.

One thing that is similar but not quite the same as testing is that I run an autolinter, the linter is ESLint, to catch some bugs before I commit.

The autolinter did expose a flaw in the way I was handling the client-side logic of the violations, and allowed for it to perform better for both the user and prevented errors from occurring server-side.

## Real-World Grounding & Lessons Learned
The main decision that was made was in regards to how Authentication was performed. Originally I wanted to use a WebSocket between the plugin and the dashboard to handle sessions but I encountered some difficulties implementing it.

Additionally, one potential concern I have is of the connection to the database being over-flowed. Both on the plugin and dashboard side. The reason is that I am using a single connection with the dashboard for all the queries made. This could result in slowed operations if the database grows, but I don’t have any evidence of that yet.

I think that the API could have been given more direction. Additionally, including comprehensive tests and some documentation for the future would be a positive move too.

**No usage of AI tools was used, aside from experimentation that was never implemented. Linter may count.*