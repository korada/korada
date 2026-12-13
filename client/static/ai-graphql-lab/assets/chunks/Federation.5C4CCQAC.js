import{c as t,d as c,e as s}from"./chunk.FV35OEAP.js";var p=t(c(),1);var n={recordedAt:"2026-12-13T20:09:08.762Z",upstream:"bundled mock with the same schema as https://countries.trevorblades.com/graphql",subgraphs:["advisories","countries"],supergraph:`schema @link(url: "https://specs.apollo.dev/link/v1.0") @link(url: "https://specs.apollo.dev/join/v0.5", for: EXECUTION) @link(url: "https://specs.apollo.dev/connect/v0.4", for: EXECUTION) @link(url: "https://specs.graphql-mesh.dev/core/v0.1", import: ["@additionalField"]) @link(url: "https://graphql.github.io/graphql-federation-spec/v0.0", import: ["@lookup"]) @join__directive(graphs: [ADVISORIES], name: "link", args: {url: "https://specs.apollo.dev/connect/v0.4", import: ["@connect", "@source"]}) @join__directive(graphs: [ADVISORIES], name: "source", args: {name: "advisories", http: {baseURL: "http://127.0.0.1:42807"}}) {
  query: Query
}

directive @join__enumValue(graph: join__Graph!) repeatable on ENUM_VALUE

directive @join__graph(name: String!, url: String!) on ENUM_VALUE

directive @join__field(graph: join__Graph, requires: join__FieldSet, provides: join__FieldSet, type: String, external: Boolean, override: String, usedOverridden: Boolean) repeatable on FIELD_DEFINITION | INPUT_FIELD_DEFINITION

directive @join__implements(graph: join__Graph!, interface: String!) repeatable on OBJECT | INTERFACE

directive @join__type(graph: join__Graph!, key: join__FieldSet, extension: Boolean! = false, resolvable: Boolean! = true, isInterfaceObject: Boolean! = false) repeatable on OBJECT | INTERFACE | UNION | ENUM | INPUT_OBJECT | SCALAR

directive @join__unionMember(graph: join__Graph!, member: String!) repeatable on UNION

directive @link(url: String, as: String, for: link__Purpose, import: [link__Import]) repeatable on SCHEMA

directive @additionalField on FIELD_DEFINITION

directive @join__directive(graphs: [join__Graph!], name: String!, args: join__DirectiveArguments) repeatable on SCHEMA | OBJECT | INTERFACE | FIELD_DEFINITION | ARGUMENT_DEFINITION

scalar join__FieldSet

scalar link__Import

enum link__Purpose {
  """
  \`SECURITY\` features provide metadata necessary to securely resolve fields.
  """
  SECURITY
  """
  \`EXECUTION\` features provide metadata necessary for operation execution.
  """
  EXECUTION
}

enum join__Graph {
  ADVISORIES @join__graph(name: "advisories", url: "http://127.0.0.1:42807")
  COUNTRIES @join__graph(name: "countries", url: "http://127.0.0.1:34351/graphql")
}

scalar ResolveToSourceArgs @join__type(graph: COUNTRIES)

type Query @join__type(graph: ADVISORIES) @join__type(graph: COUNTRIES) {
  """List every advisory"""
  listAdvisories: [Advisory] @join__field(graph: ADVISORIES) @join__directive(graphs: [ADVISORIES], name: "connect", args: {source: "advisories", http: {GET: "/advisories"}, selection: "code\\nlevel\\nsummary\\nupdatedAt"})
  """The advisory for one country"""
  getAdvisory(
    """ISO 3166-1 alpha-2 country code"""
    code: String!
  ): Advisory @join__field(graph: ADVISORIES) @join__directive(graphs: [ADVISORIES], name: "connect", args: {source: "advisories", http: {GET: "/advisories/{$args.code}"}, selection: "code\\nlevel\\nsummary\\nupdatedAt", entity: true})
  continent(code: ID!): Continent @join__directive(graphs: [COUNTRIES], name: "lookup", args: {}) @join__field(graph: COUNTRIES)
  continents(filter: ContinentFilterInput = {}): [Continent!]! @join__field(graph: COUNTRIES)
  countries(filter: CountryFilterInput = {}): [Country!]! @join__field(graph: COUNTRIES)
  country(code: ID!): Country @join__directive(graphs: [COUNTRIES], name: "lookup", args: {}) @join__field(graph: COUNTRIES)
  language(code: ID!): Language @join__directive(graphs: [COUNTRIES], name: "lookup", args: {}) @join__field(graph: COUNTRIES)
  languages(filter: LanguageFilterInput = {}): [Language!]! @join__field(graph: COUNTRIES)
  """Every country on one continent, e.g. continent: "EU"."""
  countriesByContinent(continent: String!): [Country!]! @join__field(graph: COUNTRIES)
}

type Advisory @join__type(graph: ADVISORIES, key: "code") @join__type(graph: ADVISORIES, key: "summary") {
  """ISO country code"""
  code: String!
  summary: String!
  """1 (normal precautions) to 4 (do not travel)"""
  level: Int!
  updatedAt: String
  country: Country @resolveTo(sourceName: "countries", sourceTypeName: "Query", sourceFieldName: "country", requiredSelectionSet: "{ code }", sourceArgs: {code: "{root.code}"}) @additionalField
}

type Continent @join__type(graph: COUNTRIES, key: "code") {
  code: ID!
  name: String!
  countries: [Country!]!
}

type Country @join__type(graph: COUNTRIES, key: "code") {
  code: ID!
  name: String!
  native: String!
  phone: String!
  continent: Continent!
  capital: String
  currency: String
  currencies: [String!]!
  languages: [Language!]!
  emoji: String!
  emojiU: String!
  """Travel advisory from the REST service. Not part of the Countries API."""
  advisory: Advisory @resolveTo(sourceName: "advisories", sourceTypeName: "Query", sourceFieldName: "getAdvisory", requiredSelectionSet: "{ code }", sourceArgs: {code: "{root.code}"}) @additionalField
}

type Language @join__type(graph: COUNTRIES, key: "code") {
  code: ID!
  name: String
  native: String
  rtl: Boolean!
}

input StringQueryOperatorInput @join__type(graph: COUNTRIES) {
  eq: String
  ne: String
  in: [String!]
  nin: [String!]
  regex: String
  glob: String
}

input ContinentFilterInput @join__type(graph: COUNTRIES) {
  code: StringQueryOperatorInput
}

input CountryFilterInput @join__type(graph: COUNTRIES) {
  code: StringQueryOperatorInput
  currency: StringQueryOperatorInput
  continent: StringQueryOperatorInput
  name: StringQueryOperatorInput
}

input LanguageFilterInput @join__type(graph: COUNTRIES) {
  code: StringQueryOperatorInput
}

scalar join__DirectiveArguments`,openapi:`{
  "openapi": "3.0.3",
  "info": {
    "title": "Travel Advisories",
    "description": "A tiny REST service that reports a travel advisory level per ISO country code.",
    "version": "1.0.0"
  },
  "paths": {
    "/advisories": {
      "get": {
        "operationId": "listAdvisories",
        "summary": "List every advisory",
        "responses": {
          "200": {
            "description": "All advisories",
            "content": {
              "application/json": {
                "schema": { "type": "array", "items": { "$ref": "#/components/schemas/Advisory" } }
              }
            }
          }
        }
      }
    },
    "/advisories/{code}": {
      "get": {
        "operationId": "getAdvisory",
        "summary": "The advisory for one country",
        "parameters": [
          { "name": "code", "in": "path", "required": true, "schema": { "type": "string" }, "description": "ISO 3166-1 alpha-2 country code" }
        ],
        "responses": {
          "200": {
            "description": "The advisory",
            "content": { "application/json": { "schema": { "$ref": "#/components/schemas/Advisory" } } }
          },
          "404": { "description": "No advisory for that country" }
        }
      }
    }
  },
  "components": {
    "schemas": {
      "Advisory": {
        "type": "object",
        "required": ["code", "level", "summary"],
        "properties": {
          "code": { "type": "string", "description": "ISO country code" },
          "level": { "type": "integer", "description": "1 (normal precautions) to 4 (do not travel)" },
          "summary": { "type": "string" },
          "updatedAt": { "type": "string" }
        }
      }
    }
  }
}
`,runs:[{title:"Join: GraphQL country + REST advisory",query:'{ country(code: "JP") { name capital advisory { level summary } } }',result:{data:{country:{name:"Japan",capital:"Tokyo",advisory:{level:1,summary:"Exercise normal precautions."}}}},restCalls:["GET /advisories/JP"]},{title:"Reverse join: REST advisory + GraphQL country",query:'{ getAdvisory(code: "EG") { code level summary country { name capital continent { name } } } }',result:{data:{getAdvisory:{code:"EG",level:3,summary:"Reconsider travel because of terrorism.",country:{name:"Egypt",capital:"Cairo",continent:{name:"Africa"}}}}},restCalls:["GET /advisories/EG"]},{title:"A list, joined per item",query:'{ countriesByContinent(continent: "EU") { name emoji advisory { level } } }',result:{data:{countriesByContinent:[{name:"Germany",emoji:"\u{1F1E9}\u{1F1EA}",advisory:{level:1}},{name:"France",emoji:"\u{1F1EB}\u{1F1F7}",advisory:{level:2}},{name:"Spain",emoji:"\u{1F1EA}\u{1F1F8}",advisory:{level:1}}]}},restCalls:["GET /advisories/DE","GET /advisories/FR","GET /advisories/ES"]},{title:"A missing record",query:'{ getAdvisory(code: "ZZ") { code } }',result:{data:{getAdvisory:null},errors:[{message:"Upstream HTTP Error: 404, Could not invoke operation GET /advisories/{args.code}",locations:[{line:1,column:3}],path:["getAdvisory"],extensions:{connector:{coordinate:"advisories:Query.getAdvisory@connect[0]"},code:"CONNECTOR_FETCH",serviceName:"advisories",request:{url:"http://127.0.0.1:42807/advisories/ZZ",method:"GET"},response:{status:404,statusText:"Not Found",headers:{connection:"keep-alive","content-length":"40","content-type":"application/json",date:"Sun, 13 Dec 2026 20:09:08 GMT","keep-alive":"timeout=5"},body:{error:"No advisory for that country"}}}}]},restCalls:["GET /advisories/ZZ"]}]};var e=t(s(),1);function u(){let[o,d]=(0,p.useState)(0),r=n.runs[o];return(0,e.jsxs)("div",{className:"pg",children:[(0,e.jsxs)("p",{className:"hint",children:["Federation runs Mesh Compose and Hive Gateway, which need Node and open ports, so a browser cannot host them. This is a ",(0,e.jsx)("b",{children:"recorded run"})," of the real stack from this repo (subgraphs: ",n.subgraphs.join(", "),"; upstream: ",n.upstream,"). To run it live: ",(0,e.jsx)("code",{children:"npm run federation:upstreams"}),", ",(0,e.jsx)("code",{children:"npm run federation:compose"}),", ",(0,e.jsx)("code",{children:"npm run federation:gateway"}),"."]}),(0,e.jsx)("h3",{children:"Federated queries"}),(0,e.jsx)("div",{className:"chips",children:n.runs.map((i,a)=>(0,e.jsx)("button",{className:a===o?"":"secondary",onClick:()=>d(a),children:i.title},i.title))}),(0,e.jsx)("h3",{children:"Query"}),(0,e.jsx)("pre",{children:r.query}),(0,e.jsx)("h3",{children:"Result"}),(0,e.jsx)("pre",{children:JSON.stringify(r.result,null,2)}),(0,e.jsx)("h3",{children:"REST calls the gateway made to the OpenAPI-backed service"}),(0,e.jsx)("pre",{children:r.restCalls.length?r.restCalls.join(`
`):"(none)"}),(0,e.jsxs)("details",{children:[(0,e.jsxs)("summary",{children:["Composed supergraph (",n.supergraph.length.toLocaleString()," characters)"]}),(0,e.jsx)("pre",{children:n.supergraph})]}),(0,e.jsxs)("details",{children:[(0,e.jsx)("summary",{children:"The OpenAPI document that was onboarded"}),(0,e.jsx)("pre",{children:n.openapi})]})]})}export{u as default};
