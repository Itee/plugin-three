import { expect } from 'chai'
import { BitArray } from '../../sources/common/utils/BitArray.js'
import { BitManager } from '../../sources/common/utils/BitManager.js'


describe( 'bitUtilsUnits', function () {

	describe( 'BitArray', function () {

		it( 'builds from an array of booleans', function () {
			const array = new BitArray( undefined, [ true, false, true ] )
			expect( array.getLength() ).to.equal( 3 )
			expect( array.getAt( 0 ) ).to.equal( 1 )
			expect( array.getAt( 1 ) ).to.equal( 0 )
			expect( array.getAt( 2 ) ).to.equal( 1 )
		} )

		it( 'builds from a number, shredded to its binary representation', function () {
			const array = new BitArray( undefined, 5 )
			expect( String( array.toString() ) ).to.equal( '101' )
			expect( array.toNumber() ).to.equal( 5 )
		} )

		it( 'shred of zero keeps a single zero bit', function () {
			expect( String( BitArray.shred( 0 ).toString() ) ).to.equal( '0' )
		} )

		it( 'pads with zeros up to the given size', function () {
			const array = new BitArray( 5 )
			expect( array.getLength() ).to.equal( 5 )
			expect( String( array.toString() ) ).to.equal( '00000' )
		} )

		it( 'pads an array shorter than the given size', function () {
			const array = new BitArray( 5, [ true, false ] )
			expect( String( array.toString() ) ).to.equal( '10000' )
		} )

		it( 'does not truncate when the size is smaller than the bits', function () {
			// The truncation loop condition (i > this.m_bits.length) never runs
			const array = new BitArray( 2, 5 )
			expect( array.getLength() ).to.equal( 3 )
			expect( String( array.toString() ) ).to.equal( '101' )
		} )

		it.skip( 'BUG BitArray constructor never truncates, the size loop condition is inverted', function () {} )

		it( 'getAt returns null out of range and setAt ignores out of range writes', function () {
			const array = new BitArray( undefined, [ true ] )
			expect( array.getAt( 5 ) ).to.equal( null )
			array.setAt( 5, true )
			expect( array.getLength() ).to.equal( 1 )
		} )

		it( 'setAt normalizes truthy values to one and falsy values to zero', function () {
			const array = new BitArray( 2 )
			array.setAt( 0, 'yes' )
			array.setAt( 1, 0 )
			expect( array.getAt( 0 ) ).to.equal( 1 )
			expect( array.getAt( 1 ) ).to.equal( 0 )
		} )

		it( 'getUnion merges both arrays bitwise', function () {
			const a = new BitArray( undefined, [ true, false, true ] )
			const b = new BitArray( undefined, [ false, true, true ] )
			expect( String( BitArray.getUnion( a, b ).toString() ) ).to.equal( '111' )
		} )

		it( 'getIntersection keeps the common bits', function () {
			const a = new BitArray( undefined, [ true, false, true ] )
			const b = new BitArray( undefined, [ false, true, true ] )
			expect( String( BitArray.getIntersection( a, b ).toString() ) ).to.equal( '001' )
		} )

		it( 'getDifference keeps only the left bits', function () {
			const a = new BitArray( undefined, [ true, false, true ] )
			const b = new BitArray( undefined, [ false, true, true ] )
			expect( String( BitArray.getDifference( a, b ).toString() ) ).to.equal( '100' )
		} )

		it( 'sizes the set operations on the second array only, whatever the order', function () {
			// _getLen always returns the second array length, the smallest flag is ignored
			const short = new BitArray( 3, [ true, true, true ] )
			const long  = new BitArray( 5, [ true, true, true, true, true ] )
			expect( BitArray.getUnion( long, short ).getLength() ).to.equal( 3 )
			expect( BitArray.getUnion( short, long ).getLength() ).to.equal( 5 )
		} )

		it.skip( 'BUG BitArray._getLen ignores the smallest flag and always returns the second array length', function () {} )

		it( 'resize pads or truncates in place', function () {
			const array = new BitArray( undefined, [ true, false ] )
			array.resize( 4 )
			expect( String( array.toString() ) ).to.equal( '1000' )
			array.resize( 1 )
			expect( String( array.toString() ) ).to.equal( '1' )
		} )

		it( 'resize of zero empties the array', function () {
			const array = new BitArray( 3, 7 )
			array.resize( 0 )
			expect( array.getLength() ).to.equal( 0 )
		} )

		it( 'getCompliment flips every bit', function () {
			const array = new BitArray( undefined, [ true, false ] )
			expect( String( array.getCompliment().toString() ) ).to.equal( '01' )
		} )

		it( 'toString and toNumber round trip', function () {
			const array = new BitArray( undefined, 10 )
			expect( String( array.toString() ) ).to.equal( '1010' )
			expect( array.toNumber() ).to.equal( 10 )
		} )

		it( 'toString returns a string primitive', function () {
			// String.prototype.concat coerces the String object back to a primitive
			const array = new BitArray( undefined, 1 )
			expect( typeof array.toString() ).to.equal( 'string' )
		} )

	} )

	describe( 'BitManager', function () {

		it( 'getBit returns 0 or 1', function () {
			expect( BitManager.getBit( 0b1010, 0 ) ).to.equal( 0 )
			expect( BitManager.getBit( 0b1010, 1 ) ).to.equal( 1 )
			expect( BitManager.getBit( 0b1010, 3 ) ).to.equal( 1 )
		} )

		it( 'setBit turns a bit on', function () {
			expect( BitManager.setBit( 0b0000, 2 ) ).to.equal( 0b0100 )
			expect( BitManager.setBit( 0b1010, 0 ) ).to.equal( 0b1011 )
		} )

		it( 'clearBit turns a bit off', function () {
			expect( BitManager.clearBit( 0b1111, 1 ) ).to.equal( 0b1101 )
		} )

		it( 'updateBit writes the given value', function () {
			expect( BitManager.updateBit( 0b0000, 1, true ) ).to.equal( 0b0010 )
			expect( BitManager.updateBit( 0b111, 1, false ) ).to.equal( 0b101 )
		} )

		it( 'getBits gathers the requested positions', function () {
			expect( BitManager.getBits( 0b1010, [ 1, 3 ] ) ).to.equal( 0b1010 )
			expect( BitManager.getBits( 0b1010, [ 0, 2 ] ) ).to.equal( 0 )
		} )

	} )

} )