import { expect } from 'chai'


describe( 'pluginUnits', function () {

	it( 'the package entry cannot be imported, the backend chain hits the bson v6 mismatch', async function () {
		let error = null
		try {
			await import( '../../sources/plugin-three.js' )
		} catch ( e ) {
			error = e
		}
		expect( error ).to.be.instanceOf( SyntaxError )
		expect( error.message ).to.match( /does not provide an export named 'BSON_DATA_/ )
	} )

	it( 'MongoDBThreePlugin cannot be imported for the same reason', async function () {
		let error = null
		try {
			await import( '../../sources/backend/MongoDBThreePlugin.js' )
		} catch ( e ) {
			error = e
		}
		expect( error ).to.be.instanceOf( SyntaxError )
		expect( error.message ).to.match( /does not provide an export named 'BSON_DATA_/ )
	} )

	it.skip( 'BUG registerPlugin is unusable under the declared bson ^6.10.4 range', function () {} )

} )