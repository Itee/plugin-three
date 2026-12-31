import { expect } from 'chai'
import { AbstractFileConverter } from '@itee/database'
import { AscToThree } from '../../sources/backend/converters/AscToThree.js'
import { ColladaToThree } from '../../sources/backend/converters/ColladaToThree.js'
import { DbfToThree } from '../../sources/backend/converters/DbfToThree.js'
import { FbxToThree } from '../../sources/backend/converters/FbxToThree.js'
import { JsonToThree } from '../../sources/backend/converters/JsonToThree.js'
import { LasToThree } from '../../sources/backend/converters/LasToThree.js'
import { MtlToThree } from '../../sources/backend/converters/MtlToThree.js'
import { Obj2ToThree } from '../../sources/backend/converters/Obj2ToThree.js'
import { ObjToThree } from '../../sources/backend/converters/ObjToThree.js'
import { ShpToThree } from '../../sources/backend/converters/ShpToThree.js'
import { StlToThree } from '../../sources/backend/converters/StlToThree.js'
import { TdsToThree } from '../../sources/backend/converters/TdsToThree.js'


describe( 'convertersUnits', function () {

	const dumpTypeOf = {
		AscToThree: AbstractFileConverter.DumpType.String,
		ColladaToThree: AbstractFileConverter.DumpType.ArrayBuffer,
		DbfToThree: AbstractFileConverter.DumpType.ArrayBuffer,
		FbxToThree: AbstractFileConverter.DumpType.ArrayBuffer,
		JsonToThree: AbstractFileConverter.DumpType.JSON,
		LasToThree: AbstractFileConverter.DumpType.String,
		MtlToThree: AbstractFileConverter.DumpType.String,
		Obj2ToThree: AbstractFileConverter.DumpType.JSON,
		ObjToThree: AbstractFileConverter.DumpType.JSON,
		ShpToThree: AbstractFileConverter.DumpType.ArrayBuffer,
		StlToThree: AbstractFileConverter.DumpType.JSON,
		TdsToThree: AbstractFileConverter.DumpType.ArrayBuffer
	}

	const converters = [
		[ 'AscToThree', AscToThree ],
		[ 'ColladaToThree', ColladaToThree ],
		[ 'DbfToThree', DbfToThree ],
		[ 'FbxToThree', FbxToThree ],
		[ 'JsonToThree', JsonToThree ],
		[ 'LasToThree', LasToThree ],
		[ 'MtlToThree', MtlToThree ],
		[ 'Obj2ToThree', Obj2ToThree ],
		[ 'ObjToThree', ObjToThree ],
		[ 'ShpToThree', ShpToThree ],
		[ 'StlToThree', StlToThree ],
		[ 'TdsToThree', TdsToThree ]
	]

	for ( let i = 0 ; i < converters.length ; i++ ) {

		const [ name, Converter ] = converters[ i ]

		it( `${ name } extends AbstractFileConverter with its own dump type`, function () {
			const converter = new Converter()
			expect( converter ).to.be.instanceOf( AbstractFileConverter )
			expect( converter.dumpType ).to.equal( dumpTypeOf[ name ] )
		} )

	}

	describe( 'JsonToThree._convert', function () {

		it( 'parses a minimal three JSON scene and calls onSuccess', function () {
			const converter = new JsonToThree()
			let success = null
			let error   = null
			converter._convert(
				{ metadata: { version: 4.5, type: 'Object' }, object: { type: 'Scene' } },
				{},
				( data ) => { success = data },
				null,
				( e ) => { error = e }
			)
			expect( error ).to.equal( null )
			// three-full ships its own copy of three, instanceof across copies does not hold
			expect( success.constructor.name ).to.equal( 'Scene' )
			expect( success.type ).to.equal( 'Scene' )
		} )

		it( 'calls onError when the JSON cannot be parsed', function () {
			const converter = new JsonToThree()
			let error = null
			converter._convert( {}, {}, null, null, ( e ) => { error = e } )
			expect( error ).to.be.instanceOf( TypeError )
		} )

	} )

	describe( 'ObjToThree._convert', function () {

		it( 'parses an OBJ triangle and calls onSuccess', function () {
			const converter = new ObjToThree()
			let success = null
			let error   = null
			converter._convert(
				'v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n',
				{},
				( data ) => { success = data },
				null,
				( e ) => { error = e }
			)
			expect( error ).to.equal( null )
			expect( success.constructor.name ).to.equal( 'Group' )
			expect( success.type ).to.equal( 'Group' )
			expect( success.children ).to.have.lengthOf( 1 )
		} )

		it( 'fails when the materials parameter is not a material library', function () {
			// OBJLoader2 needs materials.create, a plain object does not provide it
			const converter = new ObjToThree()
			let success = null
			let error   = null
			converter._convert(
				'v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n',
				{ materials: {} },
				( data ) => { success = data },
				null,
				( e ) => { error = e }
			)
			expect( success ).to.equal( null )
			expect( error ).to.be.instanceOf( TypeError )
			expect( error.message ).to.match( /this\.materials\.create is not a function/ )
		} )

	} )

} )