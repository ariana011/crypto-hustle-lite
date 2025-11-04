import { useEffect, useState } from "react"
import { useParams } from "react-router"
const API_KEY = import.meta.env.VITE_APP_API_KEY

function CoinDetails() {

    const { symbol } = useParams()
    const [fullDetails, setFullDetails] = useState(null)

    useEffect(() => {
        const getCoinDetail = async () => {
            const details = await fetch(
                `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${symbol}&tsyms=USD&api_key=${API_KEY}`
            )
            const description = await fetch(
                `https://min-api.cryptocompare.com/data/all/coinlist?fsym=${symbol}&api_key=${API_KEY}`
            )

            const detailsJson = await details.json()
            const descripJson = await description.json()

            setFullDetails({
                numbers: detailsJson.DISPLAY,
                textData: descripJson.Data
            })
        }

        getCoinDetail().catch(console.error)
    }, [symbol])

    return (
        <>
            {fullDetails && (
                <div>
                    <h1>{fullDetails?.textData[symbol].FullName}</h1>
                    <img
                        className="images"
                        src={`https://www.cryptocompare.com${
                            fullDetails?.numbers[symbol].USD.IMAGEURL
                        }`}
                        alt={`Small icon for ${symbol} crypto coin`}
                        />
                    <div className="description"> {fullDetails?.textData[symbol].Description}</div>
                    <br></br>
                    <div>
                        This coin was built with the algorithm{" "}
                        {fullDetails?.textData[symbol].Algorithm}{" "}
                    </div>

                    <table>
                    <tbody> 
                        <tr>
                            <th>Launch Date </th>
                            <td> </td>
                        </tr>
                        <tr>
                            <th>Website </th>
                            <td> </td>
                        </tr>
                        <tr>
                            <th>Whitepaper </th>
                            <td> </td>
                        </tr>
                    </tbody>
                    </table>
                </div>
            )}
        </>
    )
}

export default CoinDetails;