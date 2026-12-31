import { expect } from 'chai'


describe( 'typesUnits', function () {

	const types = [
		[ 'Color', '../../sources/backend/types/Color.js', 'BSON_DATA_OBJECT' ],
		[ 'Euler', '../../sources/backend/types/Euler.js', 'BSON_DATA_OBJECT' ],
		[ 'Matrix3', '../../sources/backend/types/Matrix3.js', 'BSON_DATA_ARRAY' ],
		[ 'Matrix4', '../../sources/backend/types/Matrix4.js', 'BSON_DATA_ARRAY' ],
		[ 'Quaternion', '../../sources/backend/types/Quaternion.js', 'BSON_DATA_OBJECT' ],
		[ 'Vector2', '../../sources/backend/types/Vector2.js', 'BSON_DATA_OBJECT' ],
		[ 'Vector3', '../../sources/backend/types/Vector3.js', 'BSON_DATA_OBJECT' ],
		[ 'Vector4', '../../sources/backend/types/Vector4.js', 'BSON_DATA_OBJECT' ]
	]

	for ( let i = 0 ; i < types.length ; i++ ) {

		const [ name, path, constant ] = types[ i ]

		it( `${ name } cannot be imported, bson v6 does not export ${ constant }`, async function () {
			let error = null
			try {
				await import( path )
			} catch ( e ) {
				error = e
			}
			expect( error ).to.be.instanceOf( SyntaxError )
			expect( error.message ).to.match( new RegExp( `does not provide an export named '${ constant }'` ) )
		} )

	}

	it.skip( 'BUG the mongoose types were written against the bson v4 named exports removed in bson v6, the declared ^6.10.4 range makes the whole backend unimportable', function () {} )

} )